<?php
defined( 'ABSPATH' ) || exit;
if ( ! rp_usados_gestion_trash_allowed( $v['id'] ) ) { return; }
$restore = 'papelera' === $filter;
$action = $restore ? 'restore' : 'trash';
?>
<?php if ( ! $restore ) : ?>
<details class="quick-state trash-confirm"><summary class="button">Eliminar vehículo</summary>
<?php endif; ?>
<form method="post" class="trash-action" action="<?php echo esc_url( add_query_arg( 'filtro', $filter, home_url( '/gestion/' ) ) ); ?>">
<input type="hidden" name="accion" value="<?php echo esc_attr( $action ); ?>">
<input type="hidden" name="unidad" value="<?php echo esc_attr( $v['id'] ); ?>">
<input type="hidden" name="revision" value="<?php echo esc_attr( $v['revision'] ); ?>">
<?php wp_nonce_field( 'rp_gestion_' . $action . '_' . $v['id'], '_rp_nonce', false ); ?>
<?php if ( ! $restore ) : ?>
<p><?php echo esc_html( sprintf( '¿Mover «%s» a la papelera? Saldrá del catálogo y podrás recuperarlo como borrador con sus fotos.', $v['titulo'] ) ); ?></p>
<?php endif; ?>
<button class="button" type="submit" aria-label="<?php echo esc_attr( sprintf( '%s: %s', $restore ? 'Restaurar como borrador' : 'Mover a la papelera', $v['titulo'] ) ); ?>"><?php echo $restore ? 'Restaurar como borrador' : 'Mover a la papelera'; ?></button>
</form>
<?php if ( ! $restore ) : ?></details><?php endif; ?>
