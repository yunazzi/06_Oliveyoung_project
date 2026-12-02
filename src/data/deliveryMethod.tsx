import {Table} from "@/components";

export const deliveryMethod = {
	tabList: [
		{ text: '오늘드림' },
		{ text: '픽업' }
	],
	tabContList: [
		{
			children:
				<Table type={'col'} caption={'오늘드림 테이블입니다.'}>

				</Table>
		},
		{
			children:
			<></>
		}
	]
}