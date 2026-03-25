import React, { useEffect } from 'react';
import { Dimensions, View, Text, Image } from 'react-native';
import BasicKnopLumartil from '../NutaliLiutKompintens/BasicKnopLumartil';
import { ryriqiufonasats } from '../ryriqiufonasats';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

interface QuizResultProps {
    category: string;
    level: number;
    correctAnswers: number;
    totalQuestions: number;
    onNext: () => void;
}

export default function QuizResultScreen({ category, level, correctAnswers, totalQuestions, onNext }: QuizResultProps) {
    const calculateStars = (correct: number, total: number): number => {
        const percentage = (correct / total) * 100;
        if (percentage >= 80) return 3;
        if (percentage >= 60) return 2;
        if (percentage >= 40) return 1;
        return 0;
    };

    const starsEarned = calculateStars(correctAnswers, totalQuestions);

    useEffect(() => {
        updateLevelProgress();
    }, []);

    const updateLevelProgress = async () => {
        try {
            const key = `${category}_levels`;
            const stored = await AsyncStorage.getItem(key);

            if (stored) {
                const levels = JSON.parse(stored);

                if (levels[level].stars < starsEarned) {
                    levels[level].stars = starsEarned;
                }

                if (level < levels.length - 1 && starsEarned > 0) {
                    levels[level + 1].unlocked = true;
                }

                await AsyncStorage.setItem(key, JSON.stringify(levels));
            }

            // Оновлюємо загальну статистику зірок
            await updateStarsStatistics(starsEarned);
        } catch (error) {
            console.error('Error updating level progress:', error);
        }
    };

    const updateStarsStatistics = async (stars: number) => {
        try {
            const categoryKey = category.toLowerCase();
            const statKey = `stat_${categoryKey}`;
            const stored = await AsyncStorage.getItem(statKey);

            let stats = stored ? JSON.parse(stored) : {
                stars: 0,
                correct: 0,
                wrong: 0,
                streak: 0
            };

            // Додаємо зірки до загальної кількості
            stats.stars += stars;

            await AsyncStorage.setItem(statKey, JSON.stringify(stats));
        } catch (error) {
            console.error('Error updating stars statistics:', error);
        }
    };

    return (
        <View
            style={{ 
                
                
                
                
                
                flex: 1 }}
        >
            <View style={{
                alignItems: 'center', flex: 1, paddingHorizontal: width * 0.08,
            }}>
                <Text style={{
                    marginTop: height * 0.03,
                    color: '#fff',
                    fontSize: width * 0.1,
                    marginBottom: height * 0.04,
                    fontFamily: ryriqiufonasats.runfyrtSedi,
                }}>
                    Result
                </Text>

                <View style={{
                    marginBottom: height * 0.03,
                    flexDirection: 'row',
                    gap: width * 0.05,
                }}>
                    {[1, 2, 3].map((starIndex) => (
                        <Image
                            key={starIndex}
                            source={
                                starIndex <= starsEarned
                                    ? require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/grindanstr.png')
                                    : require('../BizuqartHyriAsest/SamtrHtytrFotosIuql/nohavstar.png')
                            }
                            resizeMode='contain'
                            style={{
                                width: width * 0.23,
                                height: width * 0.23,
                            }}
                        />
                    ))}
                </View>

                <Text style={{
                    fontSize: width * 0.065,
                    fontFamily: ryriqiufonasats.runfyrtSedi,
                    marginBottom: height * 0.02,
                    color: '#FFF176',
                    textAlign: 'center',
                }} numberOfLines={1} adjustsFontSizeToFit>
                    You received {starsEarned} stars out of 3.
                </Text>

                <Text style={{
                    fontFamily: ryriqiufonasats.runfyrtRel,
                    textAlign: 'center',
                    color: '#fff',
                    marginBottom: height * 0.06,
                    fontSize: width * 0.045,
                }}>
                    You answered {correctAnswers} out of {totalQuestions} questions correctly, your stars count towards your knowledge book progress, keep going!
                </Text>

                <BasicKnopLumartil onPress={onNext} rihyFntCon='Next'   somemrlubstls={{   alignSelf: 'center',}}
                />
            </View>
        </View>
    );
}
