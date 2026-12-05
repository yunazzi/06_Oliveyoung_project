import styled from "styled-components";

type StyledProps = {
    $size?: 'md' | 'lg';
};

const sizeStyles = {
    md: '580px',
    lg: '1156px',
};

export const Dialog = styled.div<StyledProps>`
    position: relative;
    background: var(--color-common-white);
    width: ${({$size = 'md'}) => sizeStyles[$size]};
    border: 1px solid var(--color-common-black);
    border-radius: 16px;
    
    .dialog-header {
        text-align: center;
        padding: 16px 61px 0 16px;
    }
    
    .dialog-body {
        padding-top: 16px;
        margin-bottom: 20px;
        
        .dialog-inner {
            padding: 0 16px;
            height: 100%;
        }
    }
    
    .dialog-footer {
        padding: 0 16px 16px;
        
        .btn-wrap {
            display: flex;
            gap: 12px;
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