import React from 'react'
import Card from './Card'
import Text from './Texto'

export default function Operationhistory() {
  return (
    <Card className="w-full py-10 px-8">
        <Text as="div" variant="heading" className="mb-4">
            Histórico de operações
        </Text>
        <ul className='flex flex-col gap-3'>
            <Text as="li"  className="mb-2">
                1 + 1 = 2
            </Text>
            <Text as="li" variant="muted" className="mb-2">
                2 * 2 = 4
            </Text>
            <Text as="li" variant="muted" className="mb-2">
                3 - 1 = 2
            </Text>
        </ul>
    </Card>
  )
}
