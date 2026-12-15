<?php
$id = $fixture['vehicles'][1];
$before = rp_usados_gestion_values( $id );
$old_url = get_permalink( $id );
$rev = rp_usados_gestion_revision( $id );
$act = static function ( $action, $id, $rev, $nonce = null ) {
	return rp_usados_gestion_trash_action( $action, $id, $rev, $nonce ?? wp_create_nonce( "rp_gestion_{$action}_{$id}" ) );
};
foreach ( array( 0, $fixture['accounts']['subscriber']['id'] ) as $user ) {
	wp_set_current_user( $user );
	rp_gestion_check( 'trash denied without stock permissions', is_wp_error( $act( 'trash', $id, $rev ) ) );
}
wp_set_current_user( $manager );
rp_gestion_check( 'trash checks object type', is_wp_error( $act( 'trash', $fixture['page'], '' ) ) );
rp_gestion_check( 'trash checks nonce', is_wp_error( $act( 'trash', $id, $rev, 'bad' ) ) );
rp_gestion_check( 'trash checks revision', is_wp_error( $act( 'trash', $id, 'stale' ) ) );
rp_gestion_check( 'failed attempts preserve published stock', 'publish' === get_post_status( $id ) );
$GLOBALS['rp_usados_stock_cache_queue'] = array();
$invalidated = array();
add_action( 'rp_usados_stock_cache_invalidated', static function ( $payload ) use ( &$invalidated ) { $invalidated = $payload; } );
rp_gestion_check( 'manager trashes published fixture', true === $act( 'trash', $id, $rev ) );
rp_gestion_check( 'trashed fixture is in Papelera', in_array( $id, array_column( rp_usados_gestion_list( array( 'filtro' => 'papelera' ) )['items'], 'id' ), true ) );
rp_gestion_check( 'trashed fixture leaves active stock', ! in_array( $id, array_column( rp_usados_gestion_list()['items'], 'id' ), true ) );
rp_usados_stock_cache_dispatch();
rp_gestion_check( 'purge includes home, catalog and old detail', ! array_diff( array( home_url( '/' ), get_post_type_archive_link( 'vehiculo' ), $old_url ), $invalidated['urls'] ?? array() ) );
update_post_meta( $id, '_wp_trash_meta_time', time() - DAY_IN_SECONDS * ( EMPTY_TRASH_DAYS + 1 ) );
do_action( 'wp_scheduled_delete' );
rp_gestion_check( 'scheduled purge retains panel trash', 'trash' === get_post_status( $id ) );
$trash_rev = rp_usados_gestion_revision( $id );
rp_gestion_check( 'trash nonce cannot restore', is_wp_error( $act( 'restore', $id, $trash_rev, wp_create_nonce( "rp_gestion_trash_{$id}" ) ) ) );
rp_gestion_check( 'manager restores directly as draft', true === $act( 'restore', $id, $trash_rev ) && 'draft' === get_post_status( $id ) );
$before['publicacion'] = 'draft';
rp_gestion_check( 'restored data and photo associations identical', $before === rp_usados_gestion_values( $id ) );
foreach ( array_merge( array( $before['portada'] ), $before['galeria'] ) as $photo ) {
	rp_gestion_check( 'restored attachment file remains', is_file( get_attached_file( $photo ) ) );
}
