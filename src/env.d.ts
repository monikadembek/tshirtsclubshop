interface ImportMetaEnv {
	readonly PUBLIC_STRIPE_MODE?: 'test' | 'live';
}
interface ImportMeta {
	readonly env: ImportMetaEnv;
}
