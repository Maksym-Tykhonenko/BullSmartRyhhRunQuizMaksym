import advices from '../BizuqartHyriAsest/advices';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CategoryCard from '../NutaliLiutKompintens/CategoryCard';
import { View, Image, Share, Dimensions, Animated, Pressable, } from 'react-native';
import BasicKnopLumartil from '../NutaliLiutKompintens/BasicKnopLumartil';
import React, { useState, useEffect, useRef, } from 'react';

export default function BookKnolgReadAdvice({ isDetlOpnd, setDetalIsOpnd }: { isDetlOpnd: boolean, setDetalIsOpnd: React.Dispatch<React.SetStateAction<boolean>> }) {
    const { width, height } = Dimensions.get('window');
    const cardWidth = width * 0.93;
    const cardHeight = height * 0.16;
    const [generatedAdvice, setGeneratedAdvice] = useState('');

    // Animation refs
    const animatedOpacity = useRef(new Animated.Value(0)).current;

    const [openCount, setOpenCount] = useState(0);

    useEffect(() => {
        const fetchStarsAndOpens = async () => {
            try {
                let totalStars = 0;

                // Збираємо зірки з усіх категорій
                const categories = ['mathematics', 'history', 'english'];
                for (const category of categories) {
                    const statKey = `stat_${category}`;
                    const stored = await AsyncStorage.getItem(statKey);
                    if (stored) {
                        const stats = JSON.parse(stored);
                        totalStars += stats.stars || 0;
                    }
                }

                setStarCount(totalStars);

                // Отримуємо кількість відкриттів
                const opens = await AsyncStorage.getItem('book_open_count');
                setOpenCount(opens ? parseInt(opens) : 0);
            } catch (error) {
                console.error('Error fetching stars or opens:', error);
            }
        };
        fetchStarsAndOpens();
    }, [isDetlOpnd]);

    // Зірки
    const [starCount, setStarCount] = useState(0);

    // Кнопка "Open" доступна якщо starCount >= (openCount+1)*10
    const canOpen = starCount >= (openCount + 1) * 10;

    const hndlGenrAdvice = async () => {
        const randomAdvice = advices[Math.floor(Math.random() * advices.length)];
        setGeneratedAdvice(randomAdvice);
        setDetalIsOpnd(true);

        // Оновлюємо кількість відкриттів
        const newOpenCount = openCount + 1;
        await AsyncStorage.setItem('book_open_count', String(newOpenCount));
        setOpenCount(newOpenCount);

        // Додаємо 5 книжок до booksusrs
        const booksKey = 'booksusrs';
        const booksStored = await AsyncStorage.getItem(booksKey);
        let booksCount = booksStored ? parseInt(booksStored) : 0;
        booksCount += 5;
        await AsyncStorage.setItem(booksKey, String(booksCount));
    }

    // Позиції зірок по колу
    const starTotal = 10;
    const yellowStars = starCount % starTotal === 0 && starCount > 0 ? starTotal : starCount % starTotal;
    const starRadius = width * 0.35; // зменшений радіус
    const starSize = width * 0.09; // розмір зірки

    // Центр книги (по центру екрану)
    const centerX = width / 2;
    const centerY = height * 0.32; // трохи нижче, щоб виглядало як на фото

    // Зображення зірок
    const yellowStarImg = require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/grindanstr.png');
    const pinkStarImg = require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nohavstar.png');

    return (
        <View style={{ backgroundColor: 'transparent', alignItems: 'center', flex: 1, justifyContent: 'flex-start', }}>
            {!isDetlOpnd ?
                <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    flex: 1,
                    width: '100%',
                }}>
                    {/* Зірки по колу */}
                    <View style={{
                        left: 0,
                        position: 'absolute',
                        height: height,
                        top: - height * 0.1,
                        width: width,
                    }}>
                        {Array.from({ length: starTotal }).map((_, i) => {
                            // Розрахунок позиції зірки від центру книги
                            const angle = (i / starTotal) * 2 * Math.PI - Math.PI / 2;
                            const x = centerX + starRadius * Math.cos(angle) - starSize / 2;
                            const y = centerY + starRadius * Math.sin(angle) - starSize / 2;
                            return (
                                <Image key={i} source={i < yellowStars ? yellowStarImg : pinkStarImg}
                                    style={{
                                        resizeMode: 'contain',
                                        top: y,
                                        height: starSize,
                                        left: x,
                                        position: 'absolute',
                                        width: starSize,
                                    }}
                                />
                            );
                        })}
                    </View>
                    {/* Книга */}
                    <View style={{
                        justifyContent: 'center',
                        top: centerY - (width * 0.15) - height * 0.1,
                        alignItems: 'center',
                        position: 'absolute',
                        height: width * 0.3,
                        left: centerX - (width * 0.15),
                        width: width * 0.3,
                    }}>
                        <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/bookraed.png')} style={{
                            height: width * 0.4,
                            resizeMode: 'contain',
                            width: width * 0.4,
                        }} />
                    </View>

                    {canOpen ? (
                        <BasicKnopLumartil rihyFntCon='Open' onPress={hndlGenrAdvice} somemrlubstls={{
                            bottom: height * 0.16,
                            width: width * 0.7,
                            position: 'absolute',
                            alignSelf: 'center',
                        }}
                        />
                    ) : (
                        <CategoryCard
                            props={{
                                image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/onlcoweu/showstars.png'),
                                imageviewwidth: '30%',
                                width,
                                cardWidth,
                                height,
                                description: `Collect ${((openCount + 1) * 10)} stars to open the book of knowledge.`,
                                borderRadius: width * 0.04,
                                cardHeight,
                                title: "Book of Knowledge",
                            }}
                            anzstls={{ position: 'absolute', alignSelf: 'center', bottom: height * 0.16 }}
                        />
                    )}
                </View>
                : (
                    <View style={{
                        width: '100%',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flex: 1,
                        opacity: animatedOpacity,
                    }}>
                        <CategoryCard
                            props={{
                                imageviewwidth: '30%',
                                description: generatedAdvice,
                                width, image: require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/onlcoweu/showstars.png'), height, borderRadius: width * 0.04,
                                cardHeight: cardHeight * 1.111,
                                title: "Advice from a bull",
                                cardWidth,
                            }}
                            anzstls={{
                                top: - height * 0.05,
                            }}
                        />
                    </View>
                )
            }
            {(isDetlOpnd) && (
                <View style={{
                    alignSelf: 'center',
                    bottom: height * 0.04,
                    width: width * 0.91,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    position: 'absolute',
                }}>
                    <Pressable onPress={() => setDetalIsOpnd(false)} style={{ borderColor: 'white', }}>
                        <Image source={require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/swpleft.png')}
                            style={{
                                width: height * 0.07,
                                resizeMode: 'contain',
                                height: height * 0.07,
                            }}
                        />
                    </Pressable>
                    <BasicKnopLumartil somemrlubstls={{
                        alignSelf: 'center',
                        width: width * 0.7,
                    }} onPress={() => {
                        Share.share({
                            message: `My opened book of knowledge advice: "${generatedAdvice}"\n\nTry to open your own book of knowledge!`,
                        })
                    }}
                        rihyFntCon='Share'

                    />
                </View>
            )}
        </View>
    );
}
