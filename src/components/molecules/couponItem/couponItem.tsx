import * as S from './couponItem.styles.ts';
import {CheckBox, Tag, Typography} from "@/components";
import {comma} from "@/utils/numFormat/format.ts";

export type couponOptions = {
	title?: string;
	require?: string;
	unit?: number;
	dDay?: number;
	period?: string;
	isApp?: boolean;
};

type Props = {
	couponList?: couponOptions[];
};

export const CouponItems = ({
	couponList = [],
}:Props) => {
	return (
		<S.CouponList>
			{couponList.map((coupon,idx) => (
				<li className="coupon-item">
					<CheckBox id={`couponCheck${idx}`}/>
					<div className="info-box">
						<div className="title-wrap">
							<div className="left-area">
								<Typography variant={'subTitle'} weight={'semiBold'}>
									{coupon.title}
								</Typography>
								{coupon.isApp && <Tag type={'outline'} color={'red'}>APP전용</Tag>}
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
								{`D-${coupon.dDay}`}
							</Typography>
							<Typography color={'gray600'} className={'period'}>
								{coupon.period}
							</Typography>
						</div>
					</div>
				</li>
			))}
		</S.CouponList>
	)
}