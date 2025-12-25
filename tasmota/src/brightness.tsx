import { useState, useRef } from "react";
import { List, showToast} from "@vicinae/api";
import axios from "axios";
const HA = "http://192.168.1.171:8123";

export default function setBrightness() {
	const [searchText, setSearchText] = useState<string>('')
	const debounceRef = useRef<NodeJS.Timeout | null>(null);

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

			const json = JSON.stringify(res.data, null, 2);

			if (Array.isArray(res.data) && res.data.length === 0) {
				showToast({
					title: "Successfully set the bulb's brightness.",
					message: "The light service call completed successfully.",
				});
			} else {
				showToast({
					title: json,
					message: json,
				});
			}
		} catch (err) {
			showToast({ title: `Unknown error: ${err}` })
			return;
		}
	}

	return (
		<List
			searchText={searchText}
			onSearchTextChange={query => {
				setSearchText(query)

				const trimmed = query.trim();
				const isNumeric = trimmed !== "" && !isNaN(Number(trimmed));
				if (debounceRef.current) clearTimeout(debounceRef.current);
				debounceRef.current = setTimeout(() => {
					if (isNumeric && parseFloat(query) >= 0 && parseFloat(query) <= 100) {
						setBrightness(parseFloat(query))
					} else {
						showToast({ title: "Ensure value is between 0-100" })
					}
				}, 400)
			}}
			searchBarPlaceholder={'Enter a brightness percentage between 0-100%.'}
		/>
	)
}
