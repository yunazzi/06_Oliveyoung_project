import {Typography, CouponItems} from "@/components";
import type {couponOptions} from "@/components/molecules/couponItem/couponItem.tsx";

const productCoupons: couponOptions[] = [
	{
		status: 'disabled',
		title: '[APP]맞춤형 광고 동의 2천원 쿠폰',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.03',
			end: '2026.12.22'
		},
		isApp: true,
	},
	{
		title: '[9월 PINK] 4만원 이상 2천원 할인',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	},
	{
		title: '신규가입 쿠폰',
		require: '10,000원 이상 결제시 사용 가능',
		unit: 3000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	}
];
const orderCoupons: couponOptions[] = [
	{
		status: 'disabled',
		title: '[APP]맞춤형 광고 동의 2천원 쿠폰',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.03',
			end: '2026.12.22'
		},
		isApp: true,
	},
	{
		title: '[10월 PINK] 4만원 이상 2천원 할인',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	},
	{
		title: '신규가입 쿠폰',
		require: '10,000원 이상 결제시 사용 가능',
		unit: 3000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	}
];
const deliveryCoupons: couponOptions[] = [
	{
		status: 'disabled',
		title: '[APP]맞춤형 광고 동의 2천원 쿠폰',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.03',
			end: '2026.12.22'
		},
		isApp: true,
	},
	{
		title: '[11월 PINK] 4만원 이상 2천원 할인',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	},
	{
		title: '신규가입 쿠폰',
		require: '10,000원 이상 결제시 사용 가능',
		unit: 3000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	}
];
const partnerCoupons: couponOptions[] = [
	{
		status: 'disabled',
		title: '[APP]맞춤형 광고 동의 2천원 쿠폰',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.03',
			end: '2026.12.22'
		},
		isApp: true,
	},
	{
		title: '[12월 PINK] 4만원 이상 2천원 할인',
		require: '30,000원 이상 결제시 사용 가능',
		unit: 2000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	},
	{
		title: '신규가입 쿠폰',
		require: '10,000원 이상 결제시 사용 가능',
		unit: 3000,
		period: {
			start: '2026.12.01',
			end: '2026.12.22'
		},
	}
];

export const myCoupon = {
	tabList: [
		{ text: '상품' },
		{ text: '주문' },
		{ text: '배송' },
		{ text: '제휴업체' },
	],
	tabContList : [
		{children: <>
			<Typography weight={'medium'} color={'gray800'} className={'title'}>
				즉시 할인 쿠폰은 상품 금액에 자동 적용되어 있어요
			</Typography>
			<CouponItems couponList={productCoupons} />
		</>},
		{children: <>
			<Typography weight={'medium'} color={'gray800'} className={'title'}>
				장바구니 쿠폰은 주문당 1개만 사용할 수 있어요
			</Typography>
			<CouponItems couponList={orderCoupons} />
		</>},
		{ children: <CouponItems couponList={deliveryCoupons} /> },
		{ children: <CouponItems couponList={partnerCoupons} /> }
	]
}