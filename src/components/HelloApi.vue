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
	<div class="rounded-2xl border border-line bg-surface p-5 text-ink shadow-[0_1px_2px_rgb(0_0_0/0.25),0_20px_40px_-20px_rgb(0_0_0/0.6)]">
		<div class="flex items-center justify-between gap-4">
			<span class="kicker">GET /api/hello</span>
			<button
				class="rounded-full bg-accent px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] text-white transition hover:bg-accent-deep disabled:opacity-50"
				:disabled="loading"
				@click="ping"
			>
				{{ loading ? "Calling…" : "Send" }}
			</button>
		</div>
		<pre
			v-if="data"
			class="mt-4 overflow-x-auto rounded-lg border border-line bg-paper p-3 font-mono text-xs leading-relaxed text-accent-deep"
		>{{ JSON.stringify(data, null, 2) }}</pre>
	</div>
</template>
