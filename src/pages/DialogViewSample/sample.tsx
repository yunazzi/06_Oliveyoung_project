import {Dialog} from "@/components/organisms/dialog/Dialog.tsx";
import {Box, Button, GoodsGroup, SelectBox, Stepper} from "@/components";
import {ProdSelect} from "@/data";
import * as D from './sample.styles.ts';
import {useState} from "react";

export default function Sample () {
    const [openDialog, setOpenDialog] = useState(false);

    return (
        <D.Popup>
            <div className="sample-inner">
                <Button
                    type={'solid'}
                    color={'white'}
                    className={'w200'}
                    text={'옵션변경 팝업'}
                    onClick={() => setOpenDialog(true)}
                />
            </div>
            <Dialog
                title={'옵션 변경'}
                confirm={'변경'}
                isOpen={openDialog}
                handleClose={() => setOpenDialog(false)}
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
            >
            </Dialog>
        </D.Popup>
    );
}