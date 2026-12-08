import type {SelectOption} from "@/components/molecules/selectBox/SelectBox.tsx";
import thumbImg01 from "@/assets/thumb-img.png";
import thumbImg02 from "@/assets/thumb-img01.png";
import thumbImg03 from "@/assets/thumb-img02.png";
import {tag} from "@/data/tags.ts";

export const ProdSelect: SelectOption[] = [
	{
		label: '마데카소사이드 흔적리페어 10+1매',
		thumbImg: thumbImg01,
		percent: 50,
		current: 10000,
		tags: [tag.today]
	},
	{
		label: '로제 PDRN 모공결광 10+1매',
		thumbImg: thumbImg02,
		percent: 50,
		current: 10000,
		tags: [tag.today]
	},
	{
		label: '콜라겐 코어탄력 10매',
		thumbImg: thumbImg03,
		percent: 50,
		current: 10000,
		tags: [tag.today]
	},
]