import {useState} from "react";
import React from "react";

import {
    Box, Button, CheckBox, GoodsGroup, Icon,
    PayMethod, SelectBox, Stepper, Tab, TextList,
    ThumbBox, Typography, Dialog,
} from "@/components";

import {
    ProdSelect, deliveryProdList, deliveryTypeList,
    myCoupon, serviceItem, deliveryInfoList, todayDeliveryInfoList
} from "@/data";

import * as D from './sample.styles.ts';
import {comma} from "@/utils/numFormat/format.ts";


type PopupType = 'option' | 'delivery' | 'coupon' | 'pickup' | 'deliveryInfo' | 'todayDelivery' | null;   // null = 다 닫힘

export default function Sample () {
    const [openDialog, setOpenDialog] = useState<PopupType>(null);
    const closeDialog = () => setOpenDialog(null);

    return (
        <D.Popup>
            <div className="sample-inner">
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'옵션 변경 팝업'}
                    onClick={() => setOpenDialog('option')}
                />
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'배송방법 변경 팝업'}
                    onClick={() => setOpenDialog('delivery')}
                />
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'보유 쿠폰 팝업'}
                    onClick={() => setOpenDialog('coupon')}
                />
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'픽업 서비스 안내 팝업'}
                    onClick={() => setOpenDialog('pickup')}
                />
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'일반배송 안내 팝업'}
                    onClick={() => setOpenDialog('deliveryInfo')}
                />
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'오늘드림 서비스 안내 팝업'}
                    onClick={() => setOpenDialog('todayDelivery')}
                />
            </div>

            {/* 옵션 변경 팝업 */}
            <Dialog
                title={'옵션 변경'}
                confirm={'변경'}
                isOpen={openDialog === 'option'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.OptionChangePopup>
                        <SelectBox title={'옵션변경 내용입니다.'} options={ProdSelect}/>
                        <Box className={'mt-16'}>
                            <Stepper />
                            <GoodsGroup
                                originVal={20000}
                                originVar={'body'}
                                currentVal={10000}
                                currentVar={'subTitle'}
                            />
                        </Box>
                    </D.OptionChangePopup>
                }
            />

            {/* 배송방법 변경 팝업 */}
            <Dialog
                title={'배송방법 변경'}
                confirm={'변경'}
                isOpen={openDialog === 'delivery'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.DeliveryChangePopup>
                        <div className="cont-title mb-16">
                            <Typography variant={'subTitle'} weight={'medium'} color={'gray900'}>
                                선택한 3개의 상품의 배송방법을 선택해 주세요.
                            </Typography>
                        </div>
                        <ul className="delivery-prod-list">
                            {deliveryProdList.map((item) => (
                                <li className="delivery-prod-item">
                                    <ThumbBox
                                        size={'xxs'}
                                        thumbImg={item.thumbImg}
                                        thumbAlt={item.title}
                                    />
                                    <div className="info-box">
                                        <Typography weight={'medium'}>{item.title}</Typography>
                                        {item.options && (
                                            <Typography weight={'medium'} color={'gray700'}>{item.options}</Typography>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </D.DeliveryChangePopup>
                }
                footerChildren={
                    <div className="delivery-method-change-list">
                        <PayMethod paymentList={deliveryTypeList} />
                        <CheckBox
                            id={'todayDelivery'}
                            text={'오늘드림 장바구니에도 담아둘래요'}
                            color={'gray800'}
                            checked
                        />
                    </div>
                }
            />

            {/* 보유 쿠폰 팝업 */}
            <Dialog
                title={'보유 쿠폰'}
                confirm={'2,000원 적용하기 (1)'} // 가변 가능
                isOpen={openDialog === 'coupon'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.MyCouponPopup>
                        <Tab
                            type={'box'}
                            tabList={myCoupon.tabList}
                            tabContList={myCoupon.tabContList}
                        />
                    </D.MyCouponPopup>
                }
            />

            {/* 픽업 서비스 안내 팝업 */}
            <Dialog
                title={'픽업 서비스 안내'}
                confirm={'픽업 가능한 올영매장 찾기'}
                isOpen={openDialog === 'pickup'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.PickupServicePopup>
                        <div className="cont-title mb-16">
                            <Typography variant={'subTitle'} weight={'medium'} color={'gray900'}>
                                온라인몰에서 주문하고 가까운 올영매장에서 바로 받아가세요.
                            </Typography>
                        </div>
                        <div className="service-step-info">
                            {serviceItem.map((item,idx) => (
                                <React.Fragment key={idx}>
                                    {idx > 0 && <Icon name={'rightArrow'} iconColor={'black'} opacity={0.4} size={'md'} className={'step'} />}
                                    <div className="step-item">
                                        <div className="icon-box">
                                            <Icon name={item.icon} iconColor={'black'} size={'auto'} />
                                        </div>
                                        <div className="info-box">
                                            <Typography weight={'semiBold'} color={'green500'}>{idx+1}</Typography>
                                            <Typography weight={'medium'}>{item.stepName}</Typography>
                                        </div>
                                    </div>
                                </React.Fragment>
                            ))}
                        </div>
                        <Box className={'mt-16'}>
                            <TextList
                                size={'md'}
                                weight={'medium'}
                                textList={
                                    [{text:'매장별 보유 재고는 다를 수 있어요.'}]
                                }
                                color={'gray600'}
                            />
                        </Box>
                    </D.PickupServicePopup>
                }
            />

            {/* 일반배송 안내 팝업 */}
            <Dialog
                title={'일반배송 안내'}
                confirm={'확인'}
                isOpen={openDialog === 'deliveryInfo'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.DeliveryInfoPopup>
                        {deliveryInfoList.map((item) => {
                            return (
                                <div className="cont-box">
                                    <div className="title-wrap mb-12">
                                        <Typography variant={'subTitle'} weight={'bold'}>
                                            {item.title}
                                        </Typography>
                                    </div>
                                    {item.boxArea && (
                                        <div className="box-area">
                                            {item?.boxArea?.map((item) => {
                                                const isFree = item.ship === '무료 배송' || item.ship === 0

                                                return (
                                                    <div className="box-item">
                                                        <Typography weight={'semiBold'} color={'gray600'} className={'left-area'}>
                                                            {item.title}
                                                        </Typography>
                                                        <Typography color={isFree ? 'green500' : 'black'} weight={isFree ? 'semiBold' : 'medium'}>
                                                            {isFree ? `무료 배송` : `${comma(item.ship)}원`}
                                                        </Typography>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                        <Box className={'mt-16'}>
                            <TextList
                                size={'md'}
                                weight={'medium'}
                                textList={
                                    [
                                        {text:'올리브영에서 직접 배송하는 상품이에요.'},
                                        {text:'추가 배송비는 장바구니와 주문결제 단계에서 확인할 수 있어요.'}
                                    ]
                                }
                                color={'gray600'}
                            />
                        </Box>
                    </D.DeliveryInfoPopup>
                }
            />

            {/* 오늘드림 서비스 안내 팝업 */}
            <Dialog
                title={'오늘드림 서비스 안내'}
                confirm={'확인'}
                isOpen={openDialog === 'todayDelivery'}
                handleClose={closeDialog}
                bodyChildren={
                    <D.TodayDeliveryPopup>
                        {todayDeliveryInfoList.map((item) => {
                            return (
                                <div className="cont-box">
                                    <div className="title-wrap mb-12">
                                        <Typography variant={'subTitle'} weight={'bold'}>
                                            {item.title}
                                        </Typography>
                                        {item.right && (
                                            <Typography weight={'medium'} color={'gray500'}>
                                                {item.right}
                                            </Typography>
                                        )}
                                    </div>
                                    {item.boxArea && (
                                        <div className="box-area">
                                            {item?.boxArea?.map((item) => {
                                                const isFree = item.ship === '무료 배송' || item.ship === 0

                                                return (
                                                    <div className="box-item">
                                                        <Typography weight={'semiBold'} color={'gray600'} className={'left-area'}>
                                                            {item.title}
                                                        </Typography>
                                                        <Typography color={isFree ? 'snbPink' : 'black'} weight={isFree ? 'semiBold' : 'medium'}>
                                                            {isFree ? `무료 배송` : `${comma(item.ship)}원`}
                                                        </Typography>
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </D.TodayDeliveryPopup>
                }
            />
        </D.Popup>
    );
}