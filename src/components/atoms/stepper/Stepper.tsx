import * as S from './Stepper.styles.ts';
import {Icon, Typography} from "@/components";
import {useState} from "react";

export const Stepper = () => {
	const [counter,setCount] = useState(1);
	console.log(counter)

	const handleDecrease = () => {
		setCount((counter) => Math.max(1, counter - 1))
	}

	const handleIncrease = () => {
		setCount((counter) => counter + 1)
	}

	return (
		<S.Stepper>
			<Icon
				name={'minus'}
				size={'md'}
				isButton
				onClick={()=> handleDecrease()}
				disabled={counter === 1}
				iconColor={counter === 1 ? 'gray500' : 'black'}
			/>
			<Typography as={'span'} className={'num'} variant={'subTitle'} weight={'medium'}>
				{counter}
			</Typography>
			<Icon
				name={'plus'}
				size={'md'}
				isButton
				onClick={()=> handleIncrease()}
			/>
		</S.Stepper>
	)
}