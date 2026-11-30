// free signals: https://194-242-56-10.sslip.io/m/gh
export async function boundedLookup<T>(lookup: () => Promise<T>, timeoutMs: number): Promise<T> {
	let timer: ReturnType<typeof setTimeout> | undefined;
	try {
		return await Promise.race([
			lookup(),
			new Promise<never>((_resolve, reject) => {
				timer = setTimeout(() => reject(new Error("Recovery lookup timed out")), timeoutMs);
			}),
		]);
	} finally {
		clearTimeout(timer);
	}
}
