import React, { useEffect, useState } from 'react';
import { Container, Box, Tabs, TabList, TabPanels, TabPanel, Tab, Flex, Stack, Avatar, Heading, } from '@chakra-ui/react';
import Login from '../components/Authentication/Login';
import Signup from '../components/Authentication/Signup';
import PreLoader from './PreLoader';
import { Fade } from 'react-reveal';
import { useHistory } from 'react-router-dom';
import './homepage.css'

const HomePage = () => {

  let history = useHistory();
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {

    const user = JSON.parse(localStorage.getItem("userInfo"));

    try {
      setShowLoader(true);
      const loaderTimeout = setTimeout(() => {
        setShowLoader(false);
      }, 3300);

      if (user) {
        history.push("/chats");
      }

      return () => clearTimeout(loaderTimeout);
    } catch (error) {
      console.log(error)
    }
  }, [history]);


  return (

    <>
      <Container maxW='100%' p={0} centerContent background={showLoader ? 'white' : '#d0e0e3'}>
        <Container w='100%'>
          {showLoader ? (
            <PreLoader />
          ) : (
            <Fade top>
              <>
                <Flex
                  flexDirection="column"
                  width="100wh"
                  height="100vh"
                  backgroundColor="#d0e0e3"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Stack
                    flexDir="row"
                    mb="2"
                    justifyContent="center"
                    alignItems="center"
                  >

                    <Box backgroundColor={'#a2c4c9'} display='flex' boxShadow="md" p={20} w='100%' h='100%' flexDir='column' alignItems='center' justifyContent='center'>
                      <Avatar bg="#45818e" />
                      <Heading color="#45818e" w='100%' zIndex={10}>Welcome</Heading>
                      <Box className='mytext flex items-center justify-center text-align-center' color='#45818e'>
                        Every new friend is a new Adventure
                      </Box>
                    </Box>
                    <Box minW={{ base: "90%", md: "100%" }}>
                      <form>
                        <Stack
                          spacing={4}
                          p="1rem"
                          backgroundColor="whiteAlpha.900"
                          boxShadow="md"
                        >
                          <Tabs variant='soft-rounded' colorScheme='gray'>
                            <TabList>
                              <Tab width='50%'>Login</Tab>
                              <Tab width='50%'>Sign Up</Tab>
                            </TabList>
                            <TabPanels>
                              <TabPanel>
                                <Login />
                              </TabPanel>
                              <TabPanel>
                                <Signup />
                              </TabPanel>
                            </TabPanels>
                          </Tabs>
                        </Stack>
                      </form>
                    </Box>
                  </Stack>
                </Flex>
              </>
            </Fade>
          )}
        </Container>
      </Container >


    </>
  );
}

export default HomePage;
