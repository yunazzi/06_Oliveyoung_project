import {Box, Button, Radio, Table, Tag, TextList, Typography} from "@/components";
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
				{/* CASE1 : 픽업매장 설정전 */}
				<S.pickupBefore>
					<Box>
						<div className="left-area">
							<Typography variant={'subTitle'} weight={'semiBold'}>픽업할 매장을 선택해 주세요</Typography>
							<Typography color={'gray600'}>매장마다 주문 상품의 픽업 가능 여부를 확인할 수 있어요.</Typography>
						</div>
						<Button type={'solid'} text={'매장선택'} color={'white'} textVariant={'body'} className={'right-area'} />
					</Box>
				</S.pickupBefore>
				{/* CASE2 : 픽업매장 설정(재고있음) */}
				<S.pickupIs>
					<div className="pickup-info-box">
						<div className="store-info">
							<Tag type={'outline'} color={'green'}>픽업 매장</Tag>
							<Typography variant={'subTitle'} weight={'bold'}>구리수택사거리점</Typography>
							<Typography weight={'medium'} color={'gray600'}>1.2km</Typography>
						</div>
						<div className="stock-info">

						</div>
						<div className="address-info">
							<Typography weight={'medium'} color={'gray900'}>경기도 구리시 건원대로 76번길 39 (인창동, 인창 2단지 주공아파트), 204-1103</Typography>
							<Typography weight={'medium'} color={'gray600'}>공동현관 출입 방법 | 자유 출입 가능</Typography>
						</div>
					</div>
				</S.pickupIs>
				{/* CASE3 : 픽업매장 설정(재고없음) */}
				<S.pickupOos>

				</S.pickupOos>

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