import {
	Layout, Typography, BreadCrumbs,
	PageTitle, Table, SelectBox,
	Button, Tag, FoldingBox, FormList, Box, CheckBox,
	ProdItem, PayMethod, Tab, Icon,
} from "@/components";

import React from "react";
import * as S from './Order.styles.ts';

import {
	paymentList, extendedList,
	deliveryMessage, orderTable, formList,
	totalOrderTable, deliveryMethod
} from "@/data";

// 체크박스
const  allAgreeList  = [
	{
		id: 'chkList1',
		text: '주문 상품정보에 대한 동의',
		desc: <>(전자상거래법 제 8조 제 2항) <br /> 상품명, 가격, 배송정보, 할인내역등을 최종 확인함</>
	},
	{
		id: 'chkList2',
		text: '전자 금융거래 기본 약관 동의',
		hasTerms: true
	},
	{
		id: 'chkList3',
		text: '개인 정보 수집 및 이용 동의',
		hasTerms: true
	},
	{
		id: 'chkList4',
		text: '개인정보 제 3자 제공 동의',
		hasTerms: true
	},
]

const orderProdList = [
	{
		title:
			<Typography variant={'title'} weight={'bold'}>
				주문상품 &nbsp;
				<Typography as={'span'} variant={'title'} weight={'bold'} color={'coral500'}>4</Typography>
				건
			</Typography>
		,
		closeChildren:
			<ProdItem defaultData={extendedList.defaultData}/>
		,
		children:
			<ProdItem extended extendedData={extendedList.extendedData}/>
	}
];

export default function Order () {
	const [isChecked, setChecked] = React.useState<string[]>([]);

	const isAllChecked = isChecked.length === allAgreeList.length;
	const handleCheckAll = (checked:boolean) => {
		setChecked(checked? allAgreeList.map((item) => item.id):[])
	}
	const handleCheck = (id:string, checked:boolean) => {
		setChecked((prev) => {
			if (checked) { // 체크했다면: 기존 바구니에 이번 항목 넣기
				return [...prev, id]
			} else { // 풀었다면: 이번 항목만 빼고 남기기 filter - 검사해서 ()값을 남겨줘
				return prev.filter((v)=> v !== id)
			}
		})
	}
	const foldList = [
		{
			title:
				<CheckBox
					id={'chkList'} text={'전체 동의'}
					checked={isAllChecked}
					onChange={handleCheckAll}
				/>,
			children:
				<div className={'checkbox-list'}>
					{allAgreeList.map((item) => (
						<div className={'checkbox-item'} key={item.id}>
							<CheckBox
								key={item.id}
								id={item.id}
								text={item.text}
								checked={isChecked.includes(item.id)}
								onChange={(check) => handleCheck(item.id, check)}
							/>

							{item.hasTerms && (
								<Button className={'right-area'} type={'text'} size={'xs'} text={'약관보기'} color={'gray500'} />
							)}

							{item.desc && (
								<Typography className={'checkbox-desc'} variant={'caption'} color={'gray600'}>
									{item.desc}
								</Typography>
							)}
						</div>
					))}
				</div>
			,
		}
	];

	return (
		<Layout>
			<S.OrderWrap className={'pt-32 pb-56'}>
				<div className="inner-wrap">
					<PageTitle>
						<Typography variant={'headingMd'} weight={'bold'}>주문・결제</Typography>
						<BreadCrumbs
							steps={['장바구니', '주문・결제', '주문 완료']}
							activeIndex={1}
						/>
					</PageTitle>

					<S.ContentWrap>
						<S.ContWrap>
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>주문자 정보</Typography>
								</div>
								<Table
									tableWidth={orderTable.tableWidth}
									tbody={orderTable.tbody}
								/>
							</S.ContBox>
							{/* 작업중 */}
							{/* CASE: 오늘 드림 및 픽업 (start) */}
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>
										배송 방법
										<Typography as={'span'} color={'gray700'}>
											*오늘드림은 비대면으로 진행돼요.
										</Typography>
									</Typography>
									<div className="right-area">
										{/* CASE1: 오늘드림*/}
										<Typography className={'delivery-method'} variant={'subTitle'} weight={'medium'}>
											배송비
											<Typography as={'span'} variant={'subTitle'} weight={'bold'}>
												<span className={'val'}>0</span>
												<span className={'unit'}>원</span>
											</Typography>
										</Typography>
										{/* CASE2: 픽업*/}
										{/*<Typography className={'delivery-method'} variant={'subTitle'} weight={'medium'}>픽업무료</Typography>*/}
										<Icon name={'question'} size={'md'} iconColor={'gray500'} isButton className={'ml-8'}/>
									</div>
								</div>
								<Tab
									tabList={deliveryMethod.tabList}
									tabContList={deliveryMethod.tabContList}
								/>
							</S.ContBox>
							{/* CASE: 오늘 드림 및 픽업 (end) */}
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>배송지 정보</Typography>
									<div className="right-area">
										<Button type='text' size='xs' text='변경' iconEnd={'right-arrow'}
												color={'gray700'} iconColor={'gray700'} />
									</div>
								</div>
								<div className="addr-info-box">
									<div className="member-info">
										<Tag type={'outline'} color={'green'}>기본 배송지</Tag>
										<Typography variant={'subTitle'} weight={'bold'}>박혜원</Typography>
									</div>
									<div className="address-info">
										<Typography weight={'medium'} color={'gray900'}>경기도 구리시 건원대로 76번길 39 (인창동, 인창 2단지 주공아파트), 204-1103</Typography>
										<Typography weight={'medium'} color={'gray600'}>공동현관 출입 방법 | 자유 출입 가능</Typography>
									</div>
								</div>
								<SelectBox title={'배송 메세지'} options={deliveryMessage}/>
							</S.ContBox>
							<S.ContBox>
								<FoldingBox
									foldList={orderProdList}
									className={'prod-fold-wrap'}
								/>
							</S.ContBox>
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>
										쿠폰 할인 정보
										<Typography as={'span'} variant={'subTitle'} weight={'semiBold'} color={'gray700'}>적용 가능 2개</Typography>
									</Typography>
									<div className="right-area">
										<Typography variant={'title'} weight={'bold'} color={'coral600'}>-4,000원</Typography>
									</div>
								</div>
								<div className="coupon-notice-info">
									<div className="notice-box">
										<Typography weight={'medium'} color={'coral600'}>최대 할인으로 자동 적용되었어요.</Typography>
										<Typography className={'right-area'} weight={'semiBold'}>맞춤형 광고 동의 2천원 쿠폰 외 1장 적용</Typography>
									</div>
									<Button
										type={'outline'}
										size={'sm'} text={'변경'}
										color={'gray900'} className={'w100'}
									/>
								</div>
							</S.ContBox>
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>포인트・기프트 카드</Typography>
									<div className="right-area">
										<Typography variant={'title'} weight={'bold'} color={'coral600'}>-4,500원</Typography>
									</div>
								</div>
								<FormList
									formList={formList}
								/>
							</S.ContBox>
							<S.ContBox>
								<div className="cont-title pb-8 mb-16">
									<Typography variant={'title'} weight={'bold'}>결제 수단</Typography>
								</div>

								<PayMethod paymentList={paymentList} />
							</S.ContBox>
						</S.ContWrap>
						<S.AsideWrap>
							<div className="payment-box">
								<div className="cont-title pb-8 mb-12">
									<Typography variant={'title'} weight={'bold'}>최종 결제 정보</Typography>
								</div>
								<div className="tbl-info-wrap">
									<Table
										tableWidth={totalOrderTable.tableWidth}
										tbody={totalOrderTable.tbody}
										textAlign={'right'}
									/>
									<div className="price-info-footer">
										<Typography variant={'subTitle'} weight={'bold'} color={'gray800'}>최종 결제 금액</Typography>
										<div className="goods-group">
											<Typography variant={'headingSm'} weight={'bold'} color={'coral600'}>36,100</Typography>
											<Typography variant={'subTitle'} weight={'semiBold'}>원</Typography>
										</div>
									</div>
									<Box className={'mt-24'}>
										<Typography weight={'medium'} color={'gray800'}>
											주문 상품정보 및 결제 대행 서비스 이용약관에 모두 동의하십니까?
										</Typography>
										<FoldingBox
											className={'mt-8'}
											foldList={foldList}
										/>
									</Box>
								</div>
							</div>
							<div className="btn-wrap mt-32">
								<Button
									type={'solid'}
									textVariant="title"
									radius={'md'}
									size={'lg'}
									color={'white'}
									text={'36,100원 결제하기'}
									className={'mb-12'}
								/>
								<CheckBox id={'chkQuickMode'} text={'지금 설정을 다음 주문 시에도 사용하기(빠른모드)'} color={'gray800'} />
							</div>
						</S.AsideWrap>
					</S.ContentWrap>
				</div>
			</S.OrderWrap>
		</Layout>
	);
}