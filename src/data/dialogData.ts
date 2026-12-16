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

export const serviceItem = [
	{
		icon: 'cart',
		stepName: '상품 구매'
	},
	{
		icon: 'ticket',
		stepName: '교환권 받기'
	},
	{
		icon: 'store',
		stepName: '매장 방문'
	},
	{
		icon: 'prodPickup',
		stepName: '상품 픽업'
	}
];

export const deliveryInfoList = [
	{
		title: '기본 배송비',
		boxArea: [
			{
				title: '2만원 이상',
				ship: '무료 배송'
			},
			{
				title: '2만원 미만',
				ship: 2500
			}
		]
	},
	{
		title: '추가 배송비',
		boxArea: [
			{
				title: '도서산간',
				ship: 2500
			},
			{
				title: '제주 지역',
				ship: 2500
			},
			{
				title: '제주 도서산간',
				ship: 7000
			}
		]
	}
];

export const todayDeliveryInfoList = [
	{
		title: '배송비',
		right: '당일 20시 이전 주문 기준',
		boxArea: [
			{
				title: '3만원 이상',
				ship: '무료 배송'
			},
			{
				title: '3만원 미만',
				ship: 2500
			}
		]
	},
	{
		title: '교환 · 반품',
		boxArea: [
			{
				title: '교환',
				ship: 2500
			},
			{
				title: '반품',
				ship: 2500
			}
		]
	}
];