<?php
// This file is generated. Do not modify it manually.
return array(
	'gh-viewer-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/gh-viewer-block',
		'version' => '0.1.0',
		'title' => 'Gh Viewer Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Display GitHub repo information.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'username' => array(
				'type' => 'string',
				'default' => ''
			),
			'repoCount' => array(
				'type' => 'string',
				'default' => '10'
			),
			'lightMode' => array(
				'type' => 'boolean',
				'default' => true
			)
		),
		'textdomain' => 'gh-viewer-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
