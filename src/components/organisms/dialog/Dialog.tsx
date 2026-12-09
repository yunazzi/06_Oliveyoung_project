import React from "react";
import * as S from './Dialog.styles';
import {Button, Icon, Typography} from "@/components";

type Props = {
    size?: 'md' | 'lg'; // md - 580 | lg - 1156
    title?: string;
    bodyChildren?: React.ReactNode;
    footerChildren?: React.ReactNode;
    confirm?: string;
    cancel?: string;
    cancelIcon?: string;
    isOpen: boolean;
    handleClose?: () => void;
};

export const Dialog = ({
    size = 'md',
    title,
    bodyChildren,
    footerChildren,
    confirm,
    cancel,
    cancelIcon,
    isOpen,
    handleClose,
}:Props) => {
    if(!isOpen) return null;

    return (
        <S.DialogWrap>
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
                    {footerChildren}
                    <div className="btn-wrap">
                        {cancel && (
                            <Button
                                size={'md'}
                                text={cancel}
                                type={'outline'}
                                color={'gray900'}
                                textVariant={'subTitle'}
                                textWeight={'semiBold'}
                                className={'full'}
                                iconEnd={cancelIcon}
                            />
                        )}
                        <Button
                            size={'md'}
                            text={confirm}
                            type={'solid'}
                            color={'white'}
                            textVariant={'subTitle'}
                            textWeight={'semiBold'}
                            className={'full'}
                            onClick={handleClose}
                        />
                    </div>
                    </div>

                    <Icon
                        name={'close'}
                        size={'md'}
                        className={'dialog-close'}
                        isButton
                        onClick={handleClose}
                    />
            </S.Dialog>

            <div className="dimmed"></div>
        </S.DialogWrap>
    );
}