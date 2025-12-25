import { useEffect } from "react";
import { showToast, popToRoot } from "@vicinae/api";
import axios from "axios";
const HA = "http://192.168.1.171:8123";

export default function Toggle() {
	async function toggle() {
		try {
			const res = await axios.post(`${HA}/api/services/light/toggle`,
				{ entity_id: "light.tasmota" }, {
				headers: {
					Authorization: `Bearer ${TOKEN}`,
					"Content-Type": "application/json"
				}
			})

			showToast({ title: `quack ${res.data}`, message: res.data })
		} catch (err) {
			showToast({ title: `Unknown error: ${err}` })
			return;
		}
	}

	async function setBrightness(percent: number) {
		try {
			const brightness = Math.round((percent * 255) / 100)
			const res = await axios.post(`${HA}/api/services/light/turn_on`,
				{ entity_id: "light.tasmota", brightness }, {
				headers: {
					Authorization: `Bearer ${TOKEN}`,
					"Content-Type": "application/json"
				}
			})

			showToast({ title: `quack ${res.data}`, message: res.data })
		} catch (err) {
			showToast({ title: `Unknown error: ${err}` })
			return;
		}
	}
	showToast({ title: " test" })
	useEffect(() => {
		toggle();
		popToRoot()
	}, []);
	return null;
}
