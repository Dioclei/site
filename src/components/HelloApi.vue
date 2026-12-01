<script setup lang="ts">
import { ref } from "vue";

const data = ref<{ message: string; colo: string; time: string } | null>(null);
const loading = ref(false);

async function ping() {
	loading.value = true;
	try {
		data.value = await (await fetch("/api/hello")).json();
	} finally {
		loading.value = false;
	}
}
</script>

<template>
	<div class="rounded-2xl border border-line bg-surface/70 p-5 backdrop-blur-sm">
		<div class="flex items-center justify-between gap-4">
			<span class="font-mono text-xs uppercase tracking-[0.2em] text-muted">GET /api/hello</span>
			<button
				class="rounded-full border border-accent/50 bg-accent/15 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-accent-soft transition hover:bg-accent/25 hover:shadow-[0_0_24px_rgb(77_124_255/0.35)] disabled:opacity-50"
				:disabled="loading"
				@click="ping"
			>
				{{ loading ? "Calling…" : "Send" }}
			</button>
		</div>
		<pre
			v-if="data"
			class="mt-4 overflow-x-auto rounded-lg border border-line bg-void/80 p-3 font-mono text-xs leading-relaxed text-accent-soft"
		>{{ JSON.stringify(data, null, 2) }}</pre>
	</div>
</template>
