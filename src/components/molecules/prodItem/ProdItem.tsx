import * as S from './ProdItem.styles.ts';
import {ThumbBox, Typography,Box} from "@/components";
import {comma} from "@/utils/numFormat/format.ts";

type Props = {
    extended?: boolean;
    defaultData?: DefaultData;
    extendedData?: ExtendedData;
};
/* 닫혔을 때 데이터 */
export type DefaultData = {
    title?: string;
    ThumbBoxList?: ThumbOptions[];
};

export type ThumbOptions = {
    thumbImg?: string;
    thumbAlt?: string;
};

/* 펼쳤을 때 데이터 */
export type ExtendedData = {
    title?: string;
    deliveryOptions?: string;
    deliveryFee?: string;
    expProdList?: ExtendedData[];
    prodList?: prodItem[];
};

export type prodItem = {
    thumbImg?: string;
    thumbAlt?: string;
    title?: string;
    option?: string;
    price?: number;
    count?: number;
}

export const ProdItem = ({
    extended = false,
    defaultData,
    extendedData
}:Props) => {
    return (
        <S.ProdItem
            $extended={extended}
            className='prod-item'
        >
            {/* extended 값 경우 - 펼쳤을 때 */}
            {extended ? (
                <div className={'exp-prod-wrap'}>
                    {extendedData?.expProdList?.map((group,groupIdx) => (
                        <Box className={'exp-box-item'} key={groupIdx}>
                            <div className="title-wrap mb-16">
                                <Typography variant={'subTitle'} weight={'bold'}>
                                    {group.deliveryOptions}
                                </Typography>
                                <Typography className={'right-area'} variant={'subTitle'} weight={'semiBold'} color={group.deliveryOptions === '제휴 업체 배송 상품' ? 'gray600' : 'green600'}>
                                    {group?.deliveryFee}
                                </Typography>
                            </div>
                            <Box type={'white'}>
                                <ul className="product-list">
                                    {group.prodList?.map((item,itemIdx) => (
                                        <li className="product-item" key={itemIdx}>
                                            <ThumbBox size={'xxs'} thumbImg={item.thumbImg} thumbAlt={item.thumbAlt} />
                                            <div className="info-box">
                                                <Typography weight={'medium'} className={'product-title'}>
                                                    {item?.title}
                                                </Typography>
                                                <Typography weight={'medium'} color={'gray700'} className={'product-options'}>
                                                    {item?.option}
                                                </Typography>
                                                <div className="product-unit">
                                                    <Typography variant={'subTitle'} weight={'bold'} className={'product-price'}>
                                                        <span className="val">{comma(item.price ?? 0)}</span>
                                                        <span className="unit">원</span>
                                                    </Typography>
                                                    <Typography variant={'subTitle'} weight={'medium'} className={'product-count'}>
                                                        <span className="val">{item.count}</span>
                                                        <span className="unit">개</span>
                                                    </Typography>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Box>
                        </Box>
                    ))}
                </div>
            ) : (
                <div className={'def-prod-wrap'}>
                    <Typography variant={'subTitle'} weight={'semiBold'} color={'gray900'} className={'title-box'}>
                        {defaultData?.title}
                    </Typography>
                    <div className="info-box">
                        {defaultData?.ThumbBoxList?.map((item, idx) => (
                            <ThumbBox key={idx} size={'xxs'} thumbImg={item.thumbImg} thumbAlt={item.thumbAlt}/>
                        ))}
                    </div>
                </div>
            )}
            {/* default 값 경우 - 닫쳤을 때 */}
        </S.ProdItem>
    );
}