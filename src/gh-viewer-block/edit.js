import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import "./editor.scss";
import { TextControl, ToggleControl, Button } from "@wordpress/components";
import { useState } from "@wordpress/element";

export default function Edit({ attributes, setAttributes }) {
	const { username, repoCount, lightMode } = attributes;
	const [repos, setRepos] = useState([]);
	const [inputUsername, setInputUsername] = useState("");

	const fetchRepos = (username) => {
		if (!username) return;

		fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos`)
			.then((res) => res.json())
			.then((data) => setRepos(data))
			.catch((err) => console.error("Error fetching data", err));
	};

	return (
		<div>
			<TextControl
				label="GitHub Username"
				value={inputUsername}
				onChange={(val) => setInputUsername(val)}
			/>

			<TextControl
				label="Number of Repos to Display"
				value={repoCount}
				onChange={(val) => setAttributes({ repoCount: val })}
			/>

			<Button
				isPrimary
				onClick={() => {
					fetchRepos(inputUsername);
					setAttributes({ username: inputUsername });
				}}
			>
				Fetch Repos
			</Button>

			<ToggleControl
				label="Light Mode"
				checked={lightMode}
				onChange={(val) => setAttributes({ lightMode: val })}
			/>

			<ul>
				{repos.slice(0, repoCount).map((repo) => (
					<li key={repo.id}>
						<a href={repo.html_url} target="_blank">
							{repo.full_name}
						</a>
						<span>⭐ {repo.stargazers_count}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
