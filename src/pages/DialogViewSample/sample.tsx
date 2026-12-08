import {Dialog} from "@/components/organisms/dialog/Dialog.tsx";
import {Box, Button, GoodsGroup, SelectBox, Stepper, ThumbBox, Typography} from "@/components";
import {ProdSelect, deliveryProdList} from "@/data";
import * as D from './sample.styles.ts';
import {useState} from "react";

type PopupType = 'option' | 'delivery' | null;   // null = 다 닫힘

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
            </div>

            {/* Dialog */}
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
            />
        </D.Popup>
    );
}