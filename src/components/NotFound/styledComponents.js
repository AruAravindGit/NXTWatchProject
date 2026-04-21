import styled from 'styled-components'

export const FailureTrext = styled.p``
export const FailureHeading = styled.h1``
export const FailureImg = styled.img`
  height: 300px;
  width: 300px;
`
export const FailureContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const NotfoundContainer = styled.div`
  background-color: ${props => (props.isDarkTheme ? '#0f0f0f' : '#f9f9f9')};
  color: ${props => (props.isDarkTheme ? '#f9f9f9' : '#0f0f0f')};
`
export const NotFoundDirection = styled.div`
  display: flex;
  flex-direction: row;
  justfify-content: flex-start;
`
