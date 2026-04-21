import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const ImgElement = styled.img`
  width: 100%;
  height: 350px;
`

export const ContentContainer = styled.li`
  list-style-type: none;
  width: 250px;
  margin-right: 15px;
  margin-bottom: 20px;
`

export const Paragraph = styled.p`
  font-family: 'Roboto';
`

export const HeadingElement = styled.h1`
  font-family: 'Roboto';
  font-size: 15px;
  font-weight: 500;
`
export const FailureButton = styled.button`
  height: 35px;
  width: 140px;
  color: #ffffff;
  background-color: blue;
  border-radius: 5px;
`

export const LinkElement = styled(Link)`
  text-decoration: none;
  color: ${props => (props.darkTheme ? '#f9f9f9' : '#0f0f0f')};
`
