import React from 'react'
import Card from './Card'
import Text from './Texto'
import CalculatorDisplay from './CalculatorDisplay'
import Button from './Button'

export default function Calculator() {
    return (
        <Card className={`flex flex-col 
    gap-[1.625rem] 
    w-[22.5rem] pt-14 pb-8 px-8
    `}
        >
            <CalculatorDisplay operation="12 + 7" result="19" />

            <div className="flex flex-col gap-3">
                <div className="flex gap-3">
                    <Button className='w-16 h-16'>CE</Button>
                    <Button className='flex-1 h-16'>C</Button>
                    <Button className='w-16 h-16' variant='primary'>
                        /
                    </Button>
                </div>
                <div className="flex gap-3">
                    <Button className='w-16 h-16'>7</Button>
                    <Button className='w-16 h-16'>8</Button>
                    <Button className='w-16 h-16'>9</Button>
                    <Button className='w-16 h-16' variant='primary'>
                        X
                    </Button>
                </div>
                <div className="flex gap-3">
                    <Button className='w-16 h-16'>4</Button>
                    <Button className='w-16 h-16'>5</Button>
                    <Button className='w-16 h-16'>6</Button>
                    <Button className='w-16 h-16' variant='primary'>
                        -
                    </Button>
                </div>
                <div className="flex gap-3">
                    <Button className='w-16 h-16'>1</Button>
                    <Button className='w-16 h-16'>2</Button>
                    <Button className='w-16 h-16'>3</Button>
                    <Button className='w-16 h-16' variant='primary'>
                        +
                    </Button>
                </div>
                <div className="flex gap-3">
                    <Button className='flex-1 h-16'>0</Button>
                    <Button className='w-16 h-16'>,</Button>
                    <Button className='w-16 h-16' variant='primary'>
                        =
                    </Button>
                </div>
            </div>
        </Card>
    )
}
