import {Typography} from "@/components";

export const totalOrderTable = {
	tableWidth: [
		{ width: '116px' },
		{ width: 'auto' }
	],
	tbody: [
		{
			text: <Typography variant={'subTitle'} weight={'medium'} color={'gray800'}>총 상품 금액</Typography>,
			td: [{text: <Typography variant={'subTitle'} weight={'semiBold'}>34,600원</Typography>,}]
		},
		{
			paddingTop: 8,
			text: <Typography variant={'subTitle'} weight={'medium'} color={'gray800'}>쿠폰 할인 금액</Typography>,
			td: [{text: <Typography variant={'subTitle'} weight={'semiBold'}>-4,000원</Typography>,}]
		},
		{
			paddingTop: 16,
			text: <Typography variant={'subTitle'} weight={'medium'} color={'gray800'}>CJ ONE 포인트</Typography>,
			td: [{text: <Typography variant={'subTitle'} weight={'semiBold'}>0P</Typography>,}]
		},
		{
			paddingTop: 8,
			text: <Typography variant={'subTitle'} weight={'medium'} color={'gray800'}>올리브 포인트</Typography>,
			td: [{text: <Typography variant={'subTitle'} weight={'semiBold'}>0P</Typography>,}]
		},
		{
			paddingTop: 16,
			text: <Typography variant={'subTitle'} weight={'medium'} color={'gray800'}>총 배송비</Typography>,
			td: [{text: <Typography variant={'subTitle'} weight={'semiBold'}>5,500원</Typography>,}]
		},
		{
			paddingTop: 12,
			text: <Typography color={'gray700'}>- 올리브영 배송</Typography>,
			td: [{text: <Typography color={'gray700'}>0원</Typography>,}]
		},
		{
			paddingTop: 4,
			text: <Typography color={'gray700'}>- 제휴 브랜드 배송</Typography>,
			td: [{text: <Typography color={'gray700'}>5,500원</Typography>,}]
		}
	]
};