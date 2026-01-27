import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { ExpoWebSpeechRecognition } from 'expo-speech-recognition';

import { MMButton } from '../../components/MMButton';
import { MMCard } from '../../components/MMCard';
import { MMInput } from '../../components/MMInput';
import { MMScreen } from '../../components/MMScreen';
import { MMText } from '../../components/MMText';
import { generateCoachReply } from '../../services/coachChat';
import { mmHapticImpact } from '../../services/haptics';
import { mmSpeak, mmStopSpeaking } from '../../services/tts';
import { useAppStore } from '../../store/appStore';
import { appTheme } from '../../theme/appTheme';

function parseLevelSwitch(input: string): { level: 1 | 2 | 3; mode: 'support' | 'command' | 'enforcement' } | null {
  const m = input.trim().match(/\blevel\s*([123])\b/i);
  if (!m) return null;
  const lvl = Number(m[1]) as 1 | 2 | 3;
  return lvl === 1
    ? { level: 1, mode: 'support' }
    : lvl === 2
      ? { level: 2, mode: 'command' }
      : { level: 3, mode: 'enforcement' };
}

export function CoachScreen() {
  const settings = useAppStore((s) => s.settings);
  const setCoachMode = useAppStore((s) => s.setCoachMode);
  const setTtsEnabled = useAppStore((s) => s.setTtsEnabled);
  const clearCoachMessages = useAppStore((s) => s.clearCoachMessages);
  const addCoachMessage = useAppStore((s) => s.addCoachMessage);
  const coachMessages = useAppStore((s) => s.coachMessages);
  const openTasks = useAppStore((s) => s.getOpenTasks());
  const streakDays = useAppStore((s) => s.getStreakDays());

  const [text, setText] = useState('');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<ExpoWebSpeechRecognition | null>(null);
  const scrollRef = useRef<ScrollView>(null);

  const mode = settings.coachMode;

  const starter = useMemo(() => {
    if (mode === 'enforcement') return 'Level 3: high-energy execution. Fast, clean, relentless.';
    if (mode === 'command') return 'Level 2: structured, firm, and focused.';
    return 'Level 1: supportive and calm. Kind, steady, and encouraging.';
  }, [mode]);

  // Seed a first coach message once (per install) to avoid a blank screen.
  useEffect(() => {
    if (coachMessages.length > 0) return;
    addCoachMessage({
      role: 'coach',
      mode,
      text: `Hi. I’m your MindMarshal Coach. ${starter} What are we doing next?`,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // auto-scroll to bottom on new messages
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  }, [coachMessages.length]);

  function sendUserMessage(message: string) {
    const trimmed = message.trim();
    if (!trimmed) return;

    mmStopSpeaking();
    addCoachMessage({ role: 'user', mode, text: trimmed });

    const levelSwitch = parseLevelSwitch(trimmed);
    if (levelSwitch) {
      setCoachMode(levelSwitch.mode);
      const ack =
        levelSwitch.level === 1
          ? `Level 1 set. I’m right here with you. What’s the next small step?`
          : levelSwitch.level === 2
            ? `Level 2 set. State the objective and the next step.`
            : `LEVEL 3 SET. LOCK IN. NAME THE TARGET. MOVE.`;
      addCoachMessage({ role: 'coach', mode: levelSwitch.mode, text: ack });
      mmSpeak(settings.ttsEnabled, ack, levelSwitch.mode);
      setText('');
      return;
    }

    const reply = generateCoachReply({ mode, openTasks, streakDays }, trimmed);
    addCoachMessage({ role: 'coach', mode, text: reply });
    mmSpeak(settings.ttsEnabled, reply, mode);

    setText('');
  }

  function stopListening() {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
    setListening(false);
  }

  function startListening() {
    if (listening) return;
    void mmHapticImpact(settings.hapticsEnabled, 'light');
    try {
      const recog = new ExpoWebSpeechRecognition();
      recog.lang = 'en-US';
      recog.continuous = false;
      recog.interimResults = true;
      recog.maxAlternatives = 1;

      recog.onresult = (event: any) => {
        const res = event.results?.[0]?.[0]?.transcript ?? '';
        if (res) setText(res);
        const isFinal = event.results?.[0]?.isFinal ?? false;
        if (isFinal) stopListening();
      };

      recog.onerror = () => {
        stopListening();
      };

      recog.onend = () => {
        setListening(false);
      };

      recognitionRef.current = recog;
      setListening(true);
      recog.start();
    } catch {
      // If speech recognition isn't available, fail silently.
      setListening(false);
    }
  }

  return (
    <MMScreen>
      <View style={{ gap: appTheme.space.sm }}>
        <MMText variant="title" weight="900">
          Coach
        </MMText>
        <MMText variant="muted">Adaptive support in your style.</MMText>
      </View>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Modes
          </MMText>
          <MMText variant="muted">Pick the tone that helps you most right now.</MMText>
          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton
              label="Level 1 • Support"
              variant={mode === 'support' ? 'primary' : 'ghost'}
              onPress={() => setCoachMode('support')}
            />
            <MMButton
              label="Level 2 • Command"
              variant={mode === 'command' ? 'primary' : 'ghost'}
              onPress={() => setCoachMode('command')}
            />
            <MMButton
              label="Level 3 • Enforcement"
              variant={mode === 'enforcement' ? 'primary' : 'ghost'}
              onPress={() => setCoachMode('enforcement')}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton
              label={settings.ttsEnabled ? 'Voice: ON' : 'Voice: OFF'}
              variant={settings.ttsEnabled ? 'secondary' : 'ghost'}
              onPress={() => setTtsEnabled(!settings.ttsEnabled)}
              style={{ minHeight: 40, paddingHorizontal: 14 }}
            />
            <MMButton
              label="Reset chat"
              variant="ghost"
              onPress={() => {
                mmStopSpeaking();
                clearCoachMessages();
              }}
              style={{ minHeight: 40, paddingHorizontal: 14 }}
            />
          </View>
        </View>
      </MMCard>

      <MMCard>
        <View style={{ gap: appTheme.space.md }}>
          <MMText variant="subtitle" weight="900">
            Check‑in
          </MMText>

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton label="I feel stuck" variant="secondary" onPress={() => sendUserMessage('I feel stuck.')} />
            <MMButton label="Plan my next hour" variant="secondary" onPress={() => sendUserMessage('Plan my next hour.')} />
            <MMButton label="Break down a task" variant="ghost" onPress={() => sendUserMessage('Help me break down a task.')} />
          </View>

          <View
            style={{
              height: 320,
              borderRadius: appTheme.radius.xl,
              borderWidth: 1,
              borderColor: appTheme.colors.border,
              backgroundColor: appTheme.colors.surfaceAlt,
              padding: appTheme.space.md,
            }}
          >
            <ScrollView ref={scrollRef} contentContainerStyle={{ gap: appTheme.space.sm }}>
              {coachMessages.map((m) => {
                const isUser = m.role === 'user';
                return (
                  <View
                    key={m.id}
                    style={{
                      alignSelf: isUser ? 'flex-end' : 'flex-start',
                      maxWidth: '92%',
                      padding: appTheme.space.md,
                      borderRadius: appTheme.radius.lg,
                      backgroundColor: isUser ? appTheme.colors.accent : appTheme.colors.surface,
                      borderWidth: 1,
                      borderColor: appTheme.colors.border,
                    }}
                  >
                    <MMText
                      weight="800"
                      style={{
                        color: isUser ? '#07101F' : appTheme.colors.text,
                        lineHeight: 20,
                      }}
                    >
                      {m.text}
                    </MMText>
                  </View>
                );
              })}
            </ScrollView>
          </View>

          <MMInput
            label={listening ? 'Listening…' : 'Message'}
            value={text}
            onChangeText={setText}
            placeholder="Tell me what’s happening. I’ll keep it small."
            multiline
          />

          <View style={{ flexDirection: 'row', gap: appTheme.space.sm, flexWrap: 'wrap' }}>
            <MMButton
              label="Send"
              onPress={() => sendUserMessage(text)}
              style={{ flexGrow: 1, minWidth: 120 }}
            />
            <Pressable
              onPress={listening ? stopListening : startListening}
              style={{
                minHeight: 46,
                paddingHorizontal: appTheme.space.lg,
                borderRadius: appTheme.radius.lg,
                alignItems: 'center',
                justifyContent: 'center',
                borderWidth: 1,
                borderColor: appTheme.colors.border,
                backgroundColor: listening ? appTheme.colors.warning : appTheme.colors.surfaceAlt,
              }}
            >
              <MMText weight="900" style={{ color: listening ? '#07101F' : appTheme.colors.text }}>
                {listening ? 'Stop Mic' : 'Mic'}
              </MMText>
            </Pressable>
          </View>
        </View>
      </MMCard>
    </MMScreen>
  );
}

