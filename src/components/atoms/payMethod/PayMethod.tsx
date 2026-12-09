import * as S from './PayMethod.styles.ts';
import {Box, Button, Typography,TextList} from "@/components";
import {useState} from "react";
import type {textOptions} from "@/components/atoms/textList/TextList.tsx";

type Props = {
    paymentList?: paymentOptions[];
    hasBenefit?: boolean;
};

export type paymentOptions = {
    text?: string;
    status?: 'def' | 'defFooter' | 'select' | 'disabled';
    benefitList?: payBenefitOptions[];
};

export type payBenefitOptions = {
    title?: string;
    textList?: textOptions[];
};

export const PayMethod = ({
    paymentList = [],
}:Props) => {
    const [selectedIdx, setSelectedIdx]  = useState<number | null>(0);
    // selectedIdx - 지금 적힌 번호 // setSelectedIdx - 새로 적을 번호

    let selectedBenefitList;
    if (selectedIdx !== null) { //값이 있다면
        selectedBenefitList = paymentList[selectedIdx]?.benefitList;
    } else {
        selectedBenefitList = undefined;
    }

    return(
        <S.PayMethod>
            <S.PayMethodList
                className={'payment-method-list'}
                $hasBenefit={!!selectedBenefitList}
            >
                {paymentList.map((item,idx) => (
                    <li className="payment-method-item" key={idx}>
                        <Button
                            textVariant={'body'}
                            className={'btn-payment-method'}
                            size={'sm'}
                            type={'outline'}
                            text={item.text}
                            status={selectedIdx === idx ? 'select' : 'def'}
                            onClick={() => setSelectedIdx(idx)}
                        />
                    </li>
                ))}
            </S.PayMethodList>

            {selectedBenefitList && (
                <S.PayMethodCont className={'mt-18'}>
                    <Box>
                        {selectedBenefitList.map((item,idx) => (
                            <div className={'payment-benefit-item'} key={idx}>
                                <Typography className={'dese-title'} variant={'caption'} weight={'medium'} color={'gray700'}>
                                    {item.title}
                                </Typography>
                                <TextList
                                    textList={item.textList}
                                    color={'gray700'}
                                />
                            </div>
                        ))}
                    </Box>
                </S.PayMethodCont>
            )}
        </S.PayMethod>
    )
}