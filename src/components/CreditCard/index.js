import {useState} from 'react'
import {
  Container,
  Heading,
  CardContainer,
  CardNumber,
  CardLabel,
  CardHolderName,
  PaymentContainer,
  PaymentHeading,
  InputContainer,
  Input,
} from './styledComponents'

const CreditCard = () => {
  const [name, setName] = useState('')
  const [number, setNumber] = useState('')

  const onChangeNumber = event => {
    setNumber(event.target.value)
  }

  const onChangeName = event => {
    setName(event.target.value)
  }

  return (
    <Container>
      <Heading>CREDIT CARD</Heading>
      <CardContainer data-testid="creditCard">
        <CardNumber>{number}</CardNumber>
        <CardLabel>CARDHOLDER NAME</CardLabel>
        <CardHolderName>{name.toUpperCase()}</CardHolderName>
      </CardContainer>

      <PaymentContainer>
        <PaymentHeading>Payment Method</PaymentHeading>
        <InputContainer>
          <Input
            type="text"
            placeholder="Card Number"
            value={number}
            onChange={onChangeNumber}
          />
          <Input
            type="text"
            placeholder="Cardholder Name"
            value={name}
            onChange={onChangeName}
          />
        </InputContainer>
      </PaymentContainer>
    </Container>
  )
}

export default CreditCard
