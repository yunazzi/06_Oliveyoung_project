import {Box, Button, Icon, Radio, Table, Tag, TextList, Typography} from "@/components";
import * as S from './deliveryMethod.styles.tsx';

const todayDeliverTable = {
	tableWidth: [
		{width: 'auto'},
		{width: 'auto'},
		{width: 'auto'},
	],
	thead: [
		{text: '배송 시간대'},
		{text: '01/11 (월)'},
		{text: '01/12 (화)'},
	],
	tbody: [
		{
			text: '12:00 - 13:00',
			td: [
				{text: '마감'},
				{
					text:
						<Radio
							id={'deliverySlot01'}
							name={'deliverySlot'}
						/>
				},
			]
		},
		{
			text: '15:00 - 16:00',
			td: [
				{
					text:
						<Radio
							id={'deliverySlot02'}
							name={'deliverySlot'}
						/>
				},
				{
					text:
						<Radio
							id={'deliverySlot03'}
							name={'deliverySlot'}
						/>
				},
			]
		},
		{
			text: '22:00 - 23:00',
			td: [
				{
					text:
						<Radio
							id={'deliverySlot04'}
							name={'deliverySlot'}
						/>
				},
				{
					text:
						<Radio
							id={'deliverySlot05'}
							name={'deliverySlot'}
						/>
				},
			]
		}
	]
}

export const textList = [
	{text: <>바코드는 영업일 <span className="green">기준 최대 24시간 이내</span> 발송돼요.</>},
	{text: <>바코드를 수신 받으신 이후 <span className="green"> [구리수택사거리점]</span>으로 방문해 주세요.</>},
	{text: <>바코드 수신 후 3일 이내 매장에 방문하지 않으실 경우 주문은 자동 취소돼요.</>},
]

export const deliveryMethod = {
	tabList: [
		{ text: '오늘드림' },
		{ text: '픽업' }
	],
	tabContList: [
		{
			children:
				<Table
					type={'col'}
					caption={'오늘드림 테이블입니다.'}
					tableWidth={todayDeliverTable.tableWidth}
					thead={todayDeliverTable.thead}
					tbody={todayDeliverTable.tbody}
				/>
		},
		{
			children:
				<S.pickupContWrap>
					{/* CASE1 : 픽업매장 설정전 (start) */}
					<S.pickupBefore>
						<Box>
							<div className="left-area">
								<Typography variant={'subTitle'} weight={'semiBold'}>픽업할 매장을 선택해 주세요</Typography>
								<Typography color={'gray600'}>매장마다 주문 상품의 픽업 가능 여부를 확인할 수 있어요.</Typography>
							</div>
							<Button type={'solid'} text={'매장선택'} color={'white'} textVariant={'body'}
							        className={'right-area'}/>
						</Box>
					</S.pickupBefore>
					{/* CASE1 : 픽업매장 설정전 (end) */}
					<S.pickupStock>
						<div className="pickup-info-box">
							<div className="store-info">
								<Tag type={'outline'} color={'green'}>픽업 매장</Tag>
								<div className="store-name">
									<Typography variant={'subTitle'} weight={'bold'}>구리수택사거리점</Typography>
									<Typography weight={'medium'} color={'gray600'}>1.2km</Typography>
								</div>
								<div className="right-area">
									<Button type='text' size='xs' text='변경' iconEnd={'right-arrow'} color={'gray700'} iconColor={'gray700'} />
								</div>
							</div>
							<div className="stock-info">
								{/* CASE2 : 픽업매장 설정(재고있음) (start) */}
								<Icon name={'pickup'} iconColor={'green500'} />
								<Typography weight={'semiBold'} color={'green500'}>
									4개 상품 모두 픽업 가능
								</Typography>
								{/* CASE2 : 픽업매장 설정(재고있음) (end) */}
								{/* CASE3 : 픽업매장 설정(재고없음) (start) */}
								<Icon name={'pickup'} iconColor={'red'} />
								<Typography weight={'semiBold'} color={'red'}>
									1개 상품 재고 부족
								</Typography>
								{/* CASE3 : 픽업매장 설정(재고없음) (end) */}
							</div>
							<div className="address-info">
								<Typography weight={'medium'} color={'gray900'}>
									경기도 구리시 검배로 35
								</Typography>
								<Typography weight={'medium'} color={'gray600'}>
									평일 10:00 - 22:30 | 토요일 10:00 - 22:30 | 공휴일 10:00 - 22:30
								</Typography>
							</div>
						</div>
					</S.pickupStock>

					<Box className={'mt-16'}>
						<TextList
							textList={textList}
							color={'gray800'}
							weight={'medium'}
						/>
					</Box>
				</S.pickupContWrap>
		}
	]
}