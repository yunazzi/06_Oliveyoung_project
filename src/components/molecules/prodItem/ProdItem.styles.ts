import styled from "styled-components";

type StyledProps = {
    $extended?: boolean;
};

export const ProdItem = styled.div<StyledProps>`
    .def-prod-wrap {
        .title-box {
            
        }
        .info-box {
            margin-top: 12px;
            display: flex;
            gap: 12px;
        }
    }
    
    .exp-prod-wrap {
        display: flex;
        flex-direction: column;
        gap: 16px;
        
        .title-wrap {
            display: flex;
            
            .right-area {
                margin-left: auto;
            }
        }
        
        .product-list {
            .product-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                
                ~.product-item {
                    border-top: 1px solid var(--color-gray-300);
                    padding-top: 16px;
                    margin-top: 16px;
                }
                
                .info-box {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    
                    .product-unit {
                        position: relative;
                        display: flex;
                        
                        .product-count {
                            display: flex;
                            align-items: center;
                            
                            &::before {
                                content:"";
                                display: inline-block;
                                width: 2px;
                                height: 12px;
                                margin: 0 8px;
                                background: var(--color-gray-200);
                            }
                        }
                        
                    }
                }
            }
        }
    }
`