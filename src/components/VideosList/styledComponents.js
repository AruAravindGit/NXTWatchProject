import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const LinkElement = styled(Link)`
  text-decoration: none;
  color: ${props => (props.value ? '#f9f9f9' : '#0f0f0f')};
`

export const VideoList = styled.li`
  list-style-type: none;
  width: 250px;
  margin-right: 10px;
  margin-bottom: 25px;
`
export const ImageElement = styled.img`
  border-radius: 12px;
  width: 100%;
`

export const ProfileImg = styled.img`
  height: 30px;
  width: 30px;
  margin-right: 15px;
`

export const ProfileConatiner = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  padding: 10px;
`

export const TextContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`

export const ParaGraph = styled.p`
  font-family: 'Roboto';
  margin-top: 0px;
  margin-bottom: 10px;
`
export const ViewsParaGraph = styled(ParaGraph)`
  font-size: 13px;
  margin-left: 8px;
`
