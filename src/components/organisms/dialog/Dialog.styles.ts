import styled from "styled-components";

type StyledProps = {
    $size?: 'md' | 'lg';
};

const sizeStyles = {
    md: '580px',
    lg: '1156px',
};

export const DialogWrap = styled.div`
    position: absolute;
    inset: 0;
    z-index: 111;
    overflow: hidden;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .dimmed {
        background-color: var(--color-gray-900);
        opacity: 0.3;
        z-index: 99;
        position: absolute;
        inset: 0;
        overflow: hidden;
        width: 100%;
        height: 100%;
    }
`;

export const Dialog = styled.div<StyledProps>`
    position: relative;
    background: var(--color-common-white);
    width: ${({$size = 'md'}) => sizeStyles[$size]};
    border-radius: 16px;
    max-height: calc(100vh - 120px);
    z-index: 100;
    
    .dialog-header {
        text-align: center;
        padding: 16px 61px 0 16px;
    }
    
    .dialog-body {
        padding-top: 16px;
        flex: 1 1 auto;
        max-height: 512px;
        overflow-y: auto;
        //overflow-x: hidden;
        display: flex;
        flex-direction: column;
        
        .dialog-inner {
            padding: 0 16px;
            height: 100%;
        }
    }
    
    .dialog-footer {
        position: relative;
        padding: 0 16px 16px;
        margin-top: 20px;
        
        .btn-wrap {
            display: flex;
            gap: 12px;
        }
        
        .delivery-method-change-list {
            margin-bottom: 20px;
            
            .btn-wrap {
                margin-bottom: 12px;
            }
        }
    }
    
    .dialog-close {
        position: absolute;
        right: 16px;
        top: 16px;
        margin: 4px;
        display: block;
    }
`;