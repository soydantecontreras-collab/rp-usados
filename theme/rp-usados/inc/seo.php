<?php
/** Public metadata uses existing confirmed content, without changing presentation. */
defined( 'ABSPATH' ) || exit;

function rp_usados_public_seo_data(): array {
	if ( is_preview() || is_feed() || is_404() || is_search() ) { return array(); }
	$is_vehicle = is_singular( 'vehiculo' );
	if ( ! is_front_page() && ! is_post_type_archive( 'vehiculo' ) && ! $is_vehicle ) { return array(); }
	$id = get_queried_object_id();
	if ( $is_vehicle && ( 'publish' !== get_post_status( $id ) || post_password_required( $id ) ) ) { return array(); }

	$image = array(
		'url' => RP_USADOS_URL . '/assets/institutional/local-institucional-960.jpg',
		'width' => 960,
		'height' => 1280,
		'type' => 'image/jpeg',
		'alt' => 'Interior de RP Usados en Ciudadela',
	);
	if ( $is_vehicle ) {
		$url = wp_get_canonical_url( $id ) ?: get_permalink( $id );
		$name = wp_html_excerpt( wp_strip_all_tags( get_the_title( $id ), true ), 90, '…' );
		$state = get_post_meta( $id, 'rp_estado_stock', true );
		$descriptions = array(
			'disponible' => 'Disponible en RP Usados, Ciudadela. Consultá por WhatsApp o visitanos en Chacabuco 399.',
			'reservado' => 'Reservado en RP Usados, Ciudadela. Consultanos por esta unidad o por otras opciones.',
			'vendido' => 'Vendido en RP Usados, Ciudadela. Consultanos por otras unidades del stock.',
		);
		$description = $name . '. ' . ( $descriptions[ $state ] ?? 'Consultá su estado en RP Usados, Ciudadela.' );
		$photo_id = get_post_thumbnail_id( $id );
		$photo = wp_get_attachment_image_src( $photo_id, 'rp-vehicle-gallery' );
		if ( $photo ) {
			$image = array(
				'url' => $photo[0], 'width' => $photo[1], 'height' => $photo[2],
				'type' => get_post_mime_type( $photo_id ) ?: 'image/jpeg',
				'alt' => wp_strip_all_tags( get_post_meta( $photo_id, '_wp_attachment_image_alt', true ) ?: get_the_title( $id ), true ),
			);
		}
	} elseif ( is_front_page() ) {
		$url = home_url( '/' );
		$description = 'RP Usados, compra y venta de autos usados en Ciudadela desde 1990. Conocé el stock, consultá por WhatsApp o visitanos en Chacabuco 399.';
	} else {
		$url = rp_usados_catalog_url();
		$description = 'Vehículos disponibles y reservados de RP Usados en Ciudadela. Mirá las fotos y los datos de cada unidad y consultanos por WhatsApp.';
	}
	return array( 'url' => $url, 'description' => $description, 'title' => wp_strip_all_tags( wp_get_document_title(), true ), 'image' => $image );
}

function rp_usados_public_seo_head(): void {
	$data = rp_usados_public_seo_data();
	if ( ! $data ) { return; }
	printf( '<meta name="description" content="%s">' . "\n", esc_attr( $data['description'] ) );
	// Core owns singular canonicals, including a static page used as Home.
	if ( ! is_singular() ) {
		printf( '<link rel="canonical" href="%s">' . "\n", esc_url( $data['url'] ) );
	}
	$properties = array(
		'og:type' => 'website',
		'og:site_name' => 'RP Usados',
		'og:title' => $data['title'],
		'og:description' => $data['description'],
		'og:url' => $data['url'],
		'og:image' => $data['image']['url'],
		'og:image:width' => (string) $data['image']['width'],
		'og:image:height' => (string) $data['image']['height'],
		'og:image:type' => $data['image']['type'],
		'og:image:alt' => $data['image']['alt'],
	);
	foreach ( $properties as $property => $value ) {
		$value = in_array( $property, array( 'og:url', 'og:image' ), true ) ? esc_url( $value ) : esc_attr( $value );
		printf( '<meta property="%s" content="%s">' . "\n", esc_attr( $property ), $value );
	}
}
add_action( 'wp_head', 'rp_usados_public_seo_head', 5 );
