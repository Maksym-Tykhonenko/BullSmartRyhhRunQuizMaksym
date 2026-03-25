import React, { useState as useOlijd, useEffect, } from 'react';

import CustomizeAppAndWilpaiprs from './CustomizeAppAndWilpaiprs';

import ThePowerOfKnowledge from './ThePowerOfKnowledge';

import StactistcMuchCorrectStreak from './StactistcMuchCorrectStreak';

import BookKnolgReadAdvice from './BookKnolgReadAdvice';

import {
    View as Bodosjfdlkcx,

    Platform as Paltore,

    Dimensions as Deiojlaksdj,

    Animated,

    Image as Igamriosf,

    SafeAreaView as SafeAreaView,
} from 'react-native';
type Vynq =
    | 'May load wallprs and skins'
    | 'Hun Iqurixz Qiziu Adn Mian'
    | 'Circled Stars Around the Book'
    | 'Raed Bolog Posts'
    | 'Show How much Correct Streak and Stars';

const { width: nurashyr, height: tamrshei } = Deiojlaksdj.get('window');

import QesintsByTopicsAndGernal from './QesintsByTopicsAndGernal';

import HurinBotNavigate from '../NutaliLiutKompintens/BisamuliByzhnLiniaKnopki';

import RendrWelcmTex from '../NutaliLiutKompintens/RendrWelcmTex';

const MainScreen: React.FC = () => {
    const [lusmarNurQIzP, setPgaAnirqort] = useOlijd<Vynq>('Hun Iqurixz Qiziu Adn Mian');
    const [isDetlOpnd, setDetalIsOpnd] = useOlijd(false);
    const [isQuizRunning, setIsQuizRunning] = useOlijd(false);
    const [isResultScreen, setIsResultScreen] = useOlijd(false);
    const fadeAnim = React.useRef(new Animated.Value(0)).current;
    const transAnim = React.useRef(new Animated.Value(40)).current;

    const showScneByName = (tab: Vynq) => {
        switch (tab) {
            case 'Hun Iqurixz Qiziu Adn Mian':
                return <QesintsByTopicsAndGernal setActiveTab={setPgaAnirqort} setIsQuizRunning={setIsQuizRunning} setIsResultScreen={setIsResultScreen} />;
            case 'Show How much Correct Streak and Stars':
                return <StactistcMuchCorrectStreak />;
            case 'Raed Bolog Posts':
                return <ThePowerOfKnowledge isDetlOpnd={isDetlOpnd} setDetalIsOpnd={setDetalIsOpnd} />;
            case 'Circled Stars Around the Book':
                return <BookKnolgReadAdvice isDetlOpnd={isDetlOpnd} setDetalIsOpnd={setDetalIsOpnd} />;
            case 'May load wallprs and skins':
                return <CustomizeAppAndWilpaiprs isDetlOpnd={isDetlOpnd} setDetalIsOpnd={setDetalIsOpnd} />;
            default:
                return null;
        }
    };

    useEffect(() => {
        setDetalIsOpnd(false);
        fadeAnim.setValue(0);
        transAnim.setValue(40);
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 420,
                useNativeDriver: true,
            }),
            Animated.timing(transAnim, {
                toValue: 0,
                duration: 420,
                useNativeDriver: true,
            }),
        ]).start();
    }, [lusmarNurQIzP]);

    return (
        <Bodosjfdlkcx style={{ flex: 1, height: tamrshei, width: nurashyr, backgroundColor: '#591F0E' }}>
            <SafeAreaView />
            <Igamriosf style={{
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
                width: nurashyr * 1.04,
                height: tamrshei,
            }} resizeMode='cover'
                source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/finoofappstrapp.png')}
            />
            {Paltore.OS === 'android' && <Bodosjfdlkcx style={{ height: tamrshei * 0.04 }} />}
            {/* <RendrWelcmTex /> */}
            <Animated.View
                style={{
                    opacity: fadeAnim,
                    zIndex: 1,
                    transform: [{ translateY: transAnim }],
                    flex: 1,
                }}
            >
                {showScneByName(lusmarNurQIzP)}
            </Animated.View>

            {!isDetlOpnd && !isQuizRunning && !isResultScreen && (
                <HurinBotNavigate smarqrpgsnc={lusmarNurQIzP} setCakitSmarPgnc={setPgaAnirqort} />
            )}

        </Bodosjfdlkcx>
    );
};

export default MainScreen;