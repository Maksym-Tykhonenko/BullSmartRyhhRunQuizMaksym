import CategoryCard from '../NutaliLiutKompintens/CategoryCard';
import { Animated, View, Image, TouchableOpacity, Share, Pressable, Dimensions, } from 'react-native';
import BasicKnopLumartil from '../NutaliLiutKompintens/BasicKnopLumartil';
import nowklege from '../BizuqartHyriAsest/nowklege';
import React, { useState, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native-gesture-handler';

export default function ThePowerOfKnowledge({ isDetlOpnd, setDetalIsOpnd }: { isDetlOpnd: boolean, setDetalIsOpnd: React.Dispatch<React.SetStateAction<boolean>> }) {
    const { width, height } = Dimensions.get('window');
    const cardWidth = width * 0.93;
    const cardHeight = height * 0.16;
    const [selectedForReading, setSelectedForReading] = useState<typeof nowklege[0] | null>(null);

    // Animation refs
    const animatedOpacity = useRef(new Animated.Value(0)).current;
    const animatedTranslateY = useRef(new Animated.Value(40)).current;
    const [showAnimated, setShowAnimated] = useState(false);
    const [pendingClose, setPendingClose] = useState(false);

    useEffect(() => {
        if (isDetlOpnd) {
            setShowAnimated(true);
            setPendingClose(false);
            animatedOpacity.setValue(0);
            animatedTranslateY.setValue(40);
            Animated.parallel([
                Animated.timing(animatedOpacity, {
                    toValue: 1,
                    duration: 350,
                    useNativeDriver: true,
                }),
                Animated.spring(animatedTranslateY, {
                    toValue: 0,
                    friction: 7,
                    useNativeDriver: true,
                }),
            ]).start();
        } else if (showAnimated) {
            setPendingClose(true);
            Animated.parallel([
                Animated.timing(animatedOpacity, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(animatedTranslateY, {
                    toValue: 40,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start(() => {
                setShowAnimated(false);
                setPendingClose(false);
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isDetlOpnd, selectedForReading]);

    return (
        <View style={{
            backgroundColor: 'transparent',
            alignItems: 'center',
            flex: 1,
            justifyContent: 'flex-start',
        }}>
            {!isDetlOpnd && !pendingClose ?
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.25 }}>
                    {nowklege.map((props, idx) => {
                        return (
                            <TouchableOpacity key={props.title} onPress={() => {
                                setSelectedForReading(props);
                                setDetalIsOpnd(true);
                            }} activeOpacity={0.8}>
                                <CategoryCard
                                    props={{
                                        ...props,
                                        color: '#AD10A3',
                                        height,
                                        textColor: '#E9D274',
                                        width,
                                        numberOfLines: 3,
                                        cardWidth,
                                        imageviewwidth: '30%',
                                        cardHeight,
                                    }}
                                />
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
                : (
                    showAnimated && (
                        <Animated.View style={{
                            opacity: animatedOpacity,
                            alignItems: 'center',
                            width: '100%',
                            transform: [{ translateY: animatedTranslateY }],
                        }}
                        >
                            <CategoryCard
                                props={{
                                    color: '#AD10A3',
                                    flexDirection: 'column',
                                    textColor: '#E9D274',
                                    cardWidth: width * 0.95,
                                    width,
                                    ...selectedForReading || nowklege[0],
                                    cardHeight: height * 0.64,
                                    imageHeight: height * 0.23,
                                    imageviewwidth: width * 0.95,
                                    height,
                                    imageBorderRadius: {
                                        bottomRight: 0,
                                        topRight: width * 0.04,
                                        topLeft: width * 0.04,
                                        bottomLeft: 0,
                                    },
                                    textBorderRadius: {
                                        bottomLeft: width * 0.04,
                                        topRight: 0,
                                        bottomRight: width * 0.04,
                                        topLeft: 0,
                                    },
                                }}
                                isDetlOpnd={isDetlOpnd}
                            />
                        </Animated.View>
                    )
                )}
            {(isDetlOpnd || pendingClose) && (
                <View style={{
                    alignItems: 'center',
                    width: width * 0.91,
                    position: 'absolute',
                    alignSelf: 'center',
                    justifyContent: 'space-between',
                    bottom: height * 0.04,
                    flexDirection: 'row',
                }}>
                    <Pressable onPress={() => setDetalIsOpnd(false)} style={{ borderColor: 'white', }}>
                        <Image style={{
                            resizeMode: 'contain',
                            width: height * 0.07,
                            height: height * 0.07,
                        }}
                            source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')}
                        />
                    </Pressable>
                    <BasicKnopLumartil onPress={() => {
                        Share.share({
                            message: `I just read "${selectedForReading?.title}"\n${selectedForReading?.description}! Did you know that? Knowledge is power!`,
                        })
                    }}
                        somemrlubstls={{ width: width * 0.7, alignSelf: 'center', }}
                        rihyFntCon='Share'
                    />
                </View>
            )}
        </View>
    );
}
