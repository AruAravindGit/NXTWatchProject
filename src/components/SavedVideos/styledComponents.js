import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const ParaGraph = styled.p`
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 10px;
`
export const ViewsParaGraph = styled(ParaGraph)`
  font-size: 13px;
  margin-left: 8px;
  margin-right: 8px;
`

export const ContentContainer = styled.li`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  list-style-type: none;
`

export const ImgElement = styled.img`
  height: 250px;
  width: 400px;
  margin-right: 15px;
  margin-bottom: 15px;
`
export const HeadingElement = styled.h1`
  font-weight: 500;
  font-size: 15px;
`
export const TextContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`
export const LinkElement = styled(Link)`
  text-decoration: none;
  color: ${props => (props.darkTheme ? '#f9f9f9' : '#0f0f0f')};
`
