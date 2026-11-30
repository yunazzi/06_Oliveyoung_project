import type {DefaultData, ExtendedData} from "@/components/molecules/prodItem/ProdItem.tsx";
import thumbImg01 from "@/assets/thumb-img01.png";

export const extendedList: {
	defaultData: DefaultData;
	extendedData: ExtendedData;
} = {
	defaultData: {
		title: '[15년 연속 1위] 메디힐 에센셜 마스크팩10/10 +1매 기획 7종 골라담기 외 3건',
		ThumbBoxList: [
			{thumbImg: thumbImg01, thumbAlt: '마스크팩'},
			{thumbImg: thumbImg01, thumbAlt: '마스크팩'},
			{thumbImg: thumbImg01, thumbAlt: '마스크팩'},
			{thumbImg: thumbImg01, thumbAlt: '마스크팩'},
		],
	},
	extendedData: {
		expProdList: [
			{
				deliveryOptions: '올리브영 배송 상품',
				deliveryFee: '20,000원 이상 무료 배송',
				prodList: [
					{
						thumbImg: thumbImg01,
						thumbAlt: '마스크팩',
						title: '[15년 연속 1위] 메디힐 에센셜 마스크팩10/10 +1매 기획 7종 골라담기',
						option: '옵션 | 마데카소사이드 흔적리페어 10+1매',
						price: 10000,
						count: 1
					},
					{
						thumbImg: thumbImg01,
						thumbAlt: '마스크팩',
						title: '[15년 연속 1위] 메디힐 에센셜 마스크팩10/10 +1매 기획 7종 골라담기',
						option: '옵션 | 마데카소사이드 흔적리페어 10+1매',
						price: 10000,
						count: 1
					}
				]
			},
			{
				deliveryOptions: '제휴 업체 배송 상품',
				deliveryFee: '배송비 5,500원',
				prodList: [
					{
						thumbImg: thumbImg01,
						thumbAlt: '마스크팩',
						title: '프로티원 에코젠 보틀 블랙 350ml',
						price: 2000,
						count: 1
					},
					{
						thumbImg: thumbImg01,
						thumbAlt: '마스크팩',
						title: 'NCT WISH(엔시티 위시) CLIP PIN',
						option: '옵션 | CLIP PIN_리쿠',
						price: 12600,
						count: 1
					}
				]
			}
		]
	},
};