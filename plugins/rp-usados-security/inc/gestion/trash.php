<?php
/** Recoverable stock removal through the private panel. */
defined( 'ABSPATH' ) || exit;

function rp_usados_gestion_trash_allowed( int $id ): bool {
	return rp_usados_gestion_access() && 'vehiculo' === get_post_type( $id )
		&& current_user_can( 'edit_post', $id ) && current_user_can( 'delete_post', $id );
}

function rp_usados_gestion_trash_action( string $action, int $id, $revision, $nonce ) {
	if ( ! in_array( $action, array( 'trash', 'restore' ), true ) ) {
		return rp_usados_gestion_error( 'rp_action', 'Acción inválida.' );
	}
	if ( ! is_string( $nonce ) || ! wp_verify_nonce( $nonce, "rp_gestion_{$action}_{$id}" ) || ! rp_usados_gestion_trash_allowed( $id ) ) {
		return rp_usados_gestion_error( 'rp_forbidden', 'No tenés permiso o la solicitud venció. Recargá el listado.', 403 );
	}
	if ( 'trash' === $action && ! EMPTY_TRASH_DAYS ) {
		return rp_usados_gestion_error( 'rp_trash_disabled', 'La papelera de WordPress está desactivada.', 409 );
	}

	$key = 'rp_gestion_lock_' . $id;
	$lock = rp_usados_gestion_lock( $key );
	if ( is_wp_error( $lock ) ) { return $lock; }

	try {
		if ( ! is_string( $revision ) || ! hash_equals( rp_usados_gestion_revision( $id ), $revision ) ) {
			return rp_usados_gestion_error( 'rp_conflict', 'La unidad cambió. Recargá el listado antes de continuar.', 409 );
		}
		$expected = 'trash' === $action ? array( 'draft', 'publish' ) : array( 'trash' );
		if ( ! in_array( get_post_status( $id ), $expected, true ) ) {
			return rp_usados_gestion_error( 'rp_conflict', 'La unidad ya no está en ese listado.', 409 );
		}

		if ( 'trash' === $action ) {
			update_post_meta( $id, '_rp_gestion_retain_trash', '1' );
			if ( '1' !== get_post_meta( $id, '_rp_gestion_retain_trash', true ) ) {
				return rp_usados_gestion_error( 'rp_storage', 'No se pudo proteger la unidad en la papelera.', 500 );
			}
			rp_usados_stock_cache_queue( $id );
			$result = wp_trash_post( $id );
			$target = 'trash';
			if ( 'trash' !== get_post_status( $id ) ) { delete_post_meta( $id, '_rp_gestion_retain_trash' ); }
		} else {
			$as_draft = static fn( $status, $post_id ) => $id === (int) $post_id ? 'draft' : $status;
			add_filter( 'wp_untrash_post_status', $as_draft, PHP_INT_MAX, 2 );
			try { $result = wp_untrash_post( $id ); }
			finally { remove_filter( 'wp_untrash_post_status', $as_draft, PHP_INT_MAX ); }
			$target = 'draft';
		}

		if ( ! $result || $target !== get_post_status( $id ) ) {
			return rp_usados_gestion_error( 'rp_storage', 'No se pudo completar la acción. Revisá el estado de la unidad.', 500 );
		}
		update_post_meta( $id, '_rp_gestion_revision', wp_generate_uuid4() );
		return true;
	} finally {
		delete_option( $key );
	}
}

// Keep recoverable panel removals out of the scheduled purge. Native admin
// operations outside the scheduled purge retain their existing permissions.
add_filter( 'pre_delete_post', static function ( $decision, WP_Post $post ) {
	if ( doing_action( 'wp_scheduled_delete' ) && 'vehiculo' === $post->post_type && 'trash' === $post->post_status
		&& '1' === get_post_meta( $post->ID, '_rp_gestion_retain_trash', true ) ) { return false; }
	return $decision;
}, 10, 2 );
add_action( 'untrashed_post', static function ( $id ) {
	if ( 'vehiculo' === get_post_type( $id ) ) { delete_post_meta( $id, '_rp_gestion_retain_trash' ); }
} );
