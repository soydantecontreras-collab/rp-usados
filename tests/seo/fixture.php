<?php
/** Disposable SEO fixtures, mounted outside webroot; never packaged. */
require_once ABSPATH . 'wp-admin/includes/image.php';
wp_set_current_user( 1 );
set_theme_mod( 'rp_whatsapp_numero', '5491125348193' );
foreach ( get_posts( array( 'post_type' => array( 'post', 'page' ), 'numberposts' => -1, 'post_status' => 'any' ) ) as $post ) { wp_delete_post( $post->ID, true ); }
$photos = array();
foreach ( array( 'landscape', 'portrait' ) as $name ) {
	$file = wp_upload_bits( 'seo-demo-' . $name . '.png', null, file_get_contents( '/gestion-fixtures/' . $name . '.png' ) );
	$id = wp_insert_attachment( array( 'post_mime_type' => 'image/png', 'post_title' => 'PATRÓN QA — NO ES STOCK', 'post_status' => 'inherit' ), $file['file'] );
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $file['file'] ) );
	update_post_meta( $id, '_wp_attachment_image_alt', 'QA "foto" <b>patrón</b> & prueba' );
	$photos[] = $id;
}
$records = array();
foreach ( array( 'disponible', 'reservado', 'vendido', 'sin-foto', 'borrador', 'protegido' ) as $index => $state ) {
	$id = wp_insert_post( array(
		'post_type' => 'vehiculo', 'post_status' => 'borrador' === $state ? 'draft' : 'publish',
		'post_name' => 'seo-qa-' . $state, 'post_title' => 'QA — "Unidad" & <b>prueba</b> ' . $state . ' 2021',
		'post_content' => 'QA texto que NO debe filtrarse a metadatos: PRECIO_SECRETO_EN_LISTADOS_98765',
		'post_password' => 'protegido' === $state ? wp_generate_password() : '',
	) );
	foreach ( array( 'rp_marca' => 'QA', 'rp_modelo' => 'Unidad de prueba', 'rp_anio' => '2021', 'rp_estado_stock' => in_array( $state, array( 'disponible', 'reservado', 'vendido' ), true ) ? $state : 'disponible', 'rp_precio_monto' => '98765', 'rp_precio_moneda' => 'TST' ) as $key => $value ) { update_post_meta( $id, $key, $value ); }
	if ( ! in_array( $state, array( 'sin-foto', 'borrador' ), true ) ) { set_post_thumbnail( $id, $photos[ $index % 2 ] ); }
	$records[ $state ] = array( 'id' => $id, 'path' => wp_make_link_relative( get_permalink( $id ) ), 'title' => 'QA — “Unidad” & prueba ' . $state . ' 2021' );
}
$front = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'qa-static-home', 'post_title' => 'QA Static Home' ) );
$other = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'qa-other-page', 'post_title' => 'QA Other Page' ) );
wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'pagina-ejemplo', 'post_title' => 'QA Página de ejemplo' ) );
wp_insert_post( array( 'post_type' => 'post', 'post_status' => 'publish', 'post_name' => 'hola-mundo', 'post_title' => 'QA Hola mundo' ) );
flush_rewrite_rules();
file_put_contents( '/gestion-output/seo-state.json', wp_json_encode( array( 'wp' => get_bloginfo( 'version' ), 'php' => PHP_VERSION, 'db' => get_class( $GLOBALS['wpdb'] ), 'records' => $records, 'front' => $front, 'other' => get_permalink( $other ) ) ) );
