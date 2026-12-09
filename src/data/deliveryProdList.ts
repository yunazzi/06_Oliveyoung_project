import thumbImg01 from "@/assets/thumb-img01.png";
import thumbImg02 from "@/assets/thumb-img02.png";
import type {paymentOptions} from "@/components/atoms/payMethod/PayMethod.tsx";

export type DeliveryProd  = {
	thumbImg?: string;
	title?: string;
	options?: string;
};

export const deliveryProdList: DeliveryProd [] = [
	{
        thumbImg: thumbImg01,
        title: '[15년 연속 1위] 메디힐 에센셜 마스크팩10/10 +1매 기획 7종 골라담기',
        options: '옵션 | 옵션 | 로제 PDRN 모공결광 10+1매 '
    },
	{
        thumbImg: thumbImg02,
        title: '[15년 연속 1위] 메디힐 에센셜 마스크팩10/10 +1매 기획 7종 골라담기',
        options: '옵션 | 마데카소사이드 흔적리페어 10+1매 '
    },
	{
        thumbImg: thumbImg01,
        title: '프로티원 에코젠 보틀 블랙 350ml'
    },
	{
        thumbImg: thumbImg02,
        title: 'NCT WISH(엔시티 위시) CLIP PIN'
    }
];

export const deliveryTypeList: paymentOptions[] = [
	{text: '일반배송'},
	{text: '픽업'},
]