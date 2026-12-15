<?php
/** Keep the native sitemap focused on the site's public content. */
defined( 'ABSPATH' ) || exit;

add_filter( 'wp_sitemaps_add_provider', static function ( $provider, $name ) {
	return 'users' === $name ? false : $provider;
}, 10, 2 );

add_filter( 'wp_sitemaps_posts_query_args', static function ( array $args, string $post_type ): array {
	$sample_slugs = array(
		'post' => array( 'hello-world', 'hola-mundo' ),
		'page' => array( 'sample-page', 'pagina-ejemplo' ),
	);

	foreach ( $sample_slugs[ $post_type ] ?? array() as $slug ) {
		$sample = get_page_by_path( $slug, OBJECT, array( $post_type ) );
		if ( $sample && (int) get_option( 'page_on_front' ) !== $sample->ID ) {
			$args['post__not_in'][] = $sample->ID;
		}
	}

	return $args;
}, 10, 2 );
