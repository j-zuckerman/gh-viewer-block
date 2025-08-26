<?php
/**
 * Plugin Name: GH Viewer Block
 * Description: A Gutenberg block to display GitHub repositories.
 * Version:     0.1.0
 * Author:      James Zuckerman
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit; // Exit if accessed directly.
}

function create_block_gh_viewer_block_block_init() {

	if ( function_exists( 'wp_register_block_types_from_metadata_collection' ) ) {
		wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
		return;
	}

	if ( function_exists( 'wp_register_block_metadata_collection' ) ) {
		wp_register_block_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
	}

	$manifest_data = require __DIR__ . '/build/blocks-manifest.php';
	foreach ( array_keys( $manifest_data ) as $block_type ) {
		register_block_type( __DIR__ . "/build/{$block_type}",         [
            'version' => filemtime( __DIR__ . "/build/{$block_type}/index.js" ),
        ]);
	}
}
add_action( 'init', 'create_block_gh_viewer_block_block_init' );
