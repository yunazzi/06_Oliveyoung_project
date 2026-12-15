import * as S from './couponItem.styles.ts';
import {CheckBox, Tag, Typography} from "@/components";
import {comma} from "@/utils/numFormat/format.ts";
import {getDDayLabel} from "@/utils/date/getDay.ts";
import {useState} from "react";


export type couponOptions = {
	status?: 'def' | 'select' | 'disabled';
	title?: string;
	require?: string;
	unit?: number;
	period: {
		start: string;
		end: string
	}
	isApp?: boolean;
};

type Props = {
	couponList?: couponOptions[];
};

export const CouponItems = ({
	couponList = [],
}:Props) => {
	const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});

	return (
		<S.CouponList>
			{couponList.map((coupon,idx) => {
				const id = `couponCheck${idx}`;
				const isDisabled = coupon.status === 'disabled';
				// 체크여부 확인
				let isChecked;

				if (isDisabled) { // 비활성화시 체크는 없음
					isChecked = false;
				} else if (checkedMap[idx] !== undefined) { // 클릭한적이 있으면, 저장된 값을 사용해라
					isChecked = checkedMap[idx];
				} else { // 클릭한적이 없으면, select 일때만 체크
					isChecked = coupon.status === 'select';
				}
				//=> const isChecked = !isDisabled && (checkedMap[idx] ?? coupon.status === 'select');

				return (
					<li className={`coupon-item${isDisabled? ' disabled': ''}`} key={id}>
						<CheckBox
							id={id}
							disabled={isDisabled}
							checked={isChecked}
							onChange={
								(checked) =>
								{setCheckedMap(
									(prev) => ({...prev, [idx]: checked})
								)}
							}
						/>
						<div className="info-box">
							<div className="title-wrap">
								<div className="left-area">
									<Typography variant={'subTitle'} weight={'semiBold'}>
										{coupon.title}
									</Typography>
								</div>
								<div className="right-area">
									<Typography variant={'title'} weight={'bold'} as={'span'} color={'coral600'} className="val">{`-${comma(coupon.unit ?? 0)}`}</Typography>
									<Typography variant={'subTitle'} weight={'medium'} as={'span'} color={'coral600'} className="unit">원</Typography>
								</div>
							</div>
							<Typography weight={'medium'} color={'gray500'} className={'require'}>
								{coupon.require}
							</Typography>
							<div className="date-wrap">
								<Typography color={'green600'} className={'dDay'}>
									{getDDayLabel(coupon.period.end)}
								</Typography>
								<Typography color={'gray600'} className={'period'}>
									<span className="start">{coupon.period.start}</span>
									-<span className="end">{coupon.period.end}</span>
								</Typography>
							</div>
							{coupon.isApp && <Tag type={'outline'} color={'red'}>APP전용</Tag>}
						</div>
						<label htmlFor={id} className={'click-area'} aria-hidden="true" />
					</li>
				)
			})}
		</S.CouponList>
	)
}