import {Radio, Table} from "@/components";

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
				>
				</Table>
		},
		{
			children:
			<></>
		}
	]
}