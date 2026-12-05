import {Dialog} from "@/components/organisms/dialog/Dialog.tsx";
import {Box, SelectBox} from "@/components";
import {telephone} from "@/data";

export default function Sample () {
    return (
        <>
            <Dialog
                title={'옵션 변경'}
                bodyChildren={
                    <>
                        <SelectBox title={'핸드폰번호'} options={telephone}/>
                        <Box className={'mt-16'}>
                            스탭퍼이이잉
                        </Box>
                    </>
                }
            >
            </Dialog>
        </>
    );
}