import type { APIRoute } from 'astro';
import { frontmatter } from '../homepage.md';

export function getStaticPaths() {
	return frontmatter.sshKeys.map(({ id, key }) => ({
		params: { id },
		props: { key },
	}));
}

export const GET: APIRoute = ({ props }) => new Response(props.key + '\n');
