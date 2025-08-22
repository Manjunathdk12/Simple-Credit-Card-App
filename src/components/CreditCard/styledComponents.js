import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: Roboto;
`

export const Heading = styled.h1`
  color: #3b4b69;
  font-size: 24px;
  font-weight: bold;
`

export const CardContainer = styled.div`
  width: 350px;
  height: 200px;
  background-image: url('https://assets.ccbp.in/frontend/hooks/credit-card-bg.png');
  background-size: cover;
  border-radius: 12px;
  padding: 20px;
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #ffffff;
`

export const CardNumber = styled.p`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 15px;
`

export const CardLabel = styled.p`
  font-size: 14px;
  color: #d3d9e0;
  margin-bottom: 4px;
`

export const CardHolderName = styled.p`
  font-size: 18px;
  font-weight: bold;
`

export const PaymentContainer = styled.div`
  width: 350px;
  background-color: #c3cad9;
  border-radius: 10px;
  padding: 20px;
`

export const PaymentHeading = styled.h1`
  font-size: 20px;
  color: #344e7a;
  margin-bottom: 15px;
`

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

export const Input = styled.input`
  padding: 10px;
  border: 1px solid #475569;
  border-radius: 6px;
  font-size: 16px;
  color: #475569;
`
