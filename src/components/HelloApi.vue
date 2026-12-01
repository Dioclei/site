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
	<div class="not-prose my-6 rounded-xl border border-slate-200 p-4">
		<button
			class="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
			:disabled="loading"
			@click="ping"
		>
			{{ loading ? "Calling…" : "Call /api/hello" }}
		</button>
		<pre v-if="data" class="mt-3 text-sm text-slate-700">{{ data }}</pre>
	</div>
</template>
