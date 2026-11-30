import {SelectBox, type SelectOption} from "@/components/molecules/selectBox/SelectBox.tsx";
import {InputBox} from "@/components";

export const telephone: SelectOption[] = [
	{label: '010'},
	{label: '016'},
	{label: '012'},
]

export const email: SelectOption[] = [
	{label: 'naver.com'},
	{label: 'gmail.com'},
	{label: 'daum.net'},
	{label: 'hanmail.com'},
]

export const deliveryMessage: SelectOption[] = [
	{label: '배송시 요청사항을 선택해주세요.'},
	{label: '부재시 문 앞에 놔주세요'},
	{label: '경비실에 맡겨 주세요.'},
	{label: '배송 전 연락 부탁드립니다.'},
	{label: '파손에 위험이 있는 상품입니다. 배송시 주의해 주세요.'},
	{label: '직접입력'},
]

export const orderTable = {
	tableWidth: [
		{ width: '116px' },
		{ width: 'auto' }
	],
	tbody: [
		{
			text: '이름',
			td: [
				{text:
					<div className={'input-group'}>
						<InputBox type={'text'} value={'박혜원'} />
					</div>
				}
			]
		},
		{
			paddingTop: 20,
			text: '전화번호',
			td: [
				{text:
					<div className={'input-group gap-12'}>
						<SelectBox title={'핸드폰번호'} options={telephone} />
						<InputBox type={'text'} value={'30566867'} />
					</div>
				}
			]
		},
		{
			paddingTop: 20,
			text: '이메일',
			td: [
				{text:
					<div className={'input-group gap-8'}>
						<InputBox type={'text'} value={'dbskgurwls'} />
						@
						<SelectBox title={'이메일'} options={email} />
					</div>
				}
			]
		}
	]
};

export const formList = [
	{
		title: 'CJ ONE 포인트',
		count: 5690,
		isTooltip: false,
		value: 'CJ ONE 포인트는 최소 1,000원 이상 보유 시 10원 단위로 사용 가능해요',
		btnText: '전액 사용',
		isAccent: true
	},
	{
		title: '올리브 포인트',
		count: 5690,
		isTooltip: true,
		value: '올리브 포인트는 10P 단위로 사용 가능해요',
		btnText: '전액 사용'
	},
	{
		title: '올리브 기프트카드',
		count: 5690,
		isTooltip: true,
		value: '올리브영 기프트카드는 최소 10원 이상 보유 시 1원 단위로 사용 가능해요',
		btnText: '조회'
	},
	{
		title: 'CJ 기프트카드',
		count: 5690,
		isTooltip: true,
		value: 'CJ 기프트카드는 최소 10원 이상 보유 시 1원 단위로 사용 가능해요',
		btnText: '조회'
	},
	{
		title: '예치금',
		count: 0,
		isTooltip: false,
		value: '예치금은 최소 1,000원 이상 보유 시 10원 단위로 사용 가능해요',
		btnText: '전액 사용'
	}
];