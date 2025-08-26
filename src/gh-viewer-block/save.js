import { useBlockProps } from "@wordpress/block-editor";

export default function save({ attributes }) {
	const { username, repoCount, lightMode } = attributes;
	return (
		<div
			{...useBlockProps.save()}
			data-username={username}
			data-repocount={repoCount}
			data-lightmode={lightMode}
		>
			<div class="gh-repo-list"> Loading repos for {username}...</div>
		</div>
	);
}
