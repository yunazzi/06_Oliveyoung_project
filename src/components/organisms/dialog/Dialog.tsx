import React from "react";
import * as S from './Dialog.styles';
import {Button, Icon, Typography} from "@/components";

type Props = {
    size?: 'md' | 'lg'; // md - 580 | lg - 1156
    title?: string;
    bodyChildren?: React.ReactNode;
};

export const Dialog = ({
    size = 'md',
    title,
    bodyChildren,
}:Props) => {
    return (
        <S.Dialog $size={size}>
            <div className="dialog-header">
                <Typography as={'h1'} className="dialog-title" variant={'title'} weight={'bold'}>
                    {title}
                </Typography>
            </div>

            <div className="dialog-body">
                <div className="dialog-inner">
                    {bodyChildren}
                </div>
            </div>

            <div className="dialog-footer">
                <div className="btn-wrap">
                    <Button
                        size={'md'}
                        text={'목록으로'}
                        type={'outline'}
                        color={'gray900'}
                        textVariant={'subTitle'}
                        textWeight={'semiBold'}
                        className={'full'}
                        iconEnd={'search'}
                    />
                    <Button
                        size={'md'}
                        text={'변경'}
                        type={'solid'}
                        color={'white'}
                        textVariant={'subTitle'}
                        textWeight={'semiBold'}
                        className={'full'}
                    />
                </div>
            </div>

            <Icon
                name={'close'}
                size={'md'}
                className={'dialog-close'}
                isButton
            />
        </S.Dialog>
    );
}