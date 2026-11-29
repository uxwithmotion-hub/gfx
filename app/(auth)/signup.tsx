import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { Appbar, Button, Chip, Surface, Text, TextInput, useTheme } from 'react-native-paper';
import { formatPublicName, useAppStore } from '../../src/store/useAppStore';

export default function SignUpScreen() {
  const theme = useTheme();
  const completeAuth = useAppStore((s) => s.completeAuth);
  const showSnackbar = useAppStore((s) => s.showSnackbar);

  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState('Aarav Patel');
  const [email, setEmail] = useState('aarav.patel@example.com');
  const [phone, setPhone] = useState('9825012345');
  const [otp, setOtp] = useState('');

  const handleSendOtp = () => {
    if (!name.trim() || !email.trim() || phone.trim().length < 10) {
      showSnackbar('Please enter your name, email, and a 10-digit mobile number.');
      return;
    }
    setStep(2);
  };

  const handleVerify = () => {
    if (otp.trim().length < 6) {
      showSnackbar('Enter the 6-digit OTP (or tap autofill 482910).');
      return;
    }
    completeAuth(name, email, phone);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header>
        <Appbar.Content title="JustGroww" titleStyle={{ fontWeight: '700' }} />
      </Appbar.Header>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content}>
          {step === 1 ? (
            <>
              <Chip compact style={[styles.badge, { backgroundColor: theme.colors.primaryContainer }]} textStyle={{ color: theme.colors.onPrimaryContainer }}>
                Open sign-up · No invite needed
              </Chip>
              <Text variant="headlineSmall" style={styles.title}>
                Real feedback from real visits.
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Sign up with your name, email, and mobile OTP. One account per mobile number.
              </Text>

              <Surface style={[styles.card, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
                <TextInput mode="outlined" label="Full name" value={name} onChangeText={setName} style={styles.input} />
                <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 12 }}>
                  Publicly shown as <Text style={{ fontWeight: '700' }}>{formatPublicName(name)}</Text> · Email &amp; mobile stay private
                </Text>

                <TextInput mode="outlined" label="Email address" keyboardType="email-address" autoCapitalize="none" value={email} onChangeText={setEmail} style={styles.input} />
                <TextInput mode="outlined" label="Mobile number (+91)" keyboardType="phone-pad" maxLength={10} value={phone} onChangeText={setPhone} />
              </Surface>

              <Button mode="contained" onPress={handleSendOtp} contentStyle={{ height: 48 }}>
                Send OTP
              </Button>
              <Text variant="labelSmall" style={styles.footerNote}>
                Shops join by invite only via the JustGroww website.
              </Text>
            </>
          ) : (
            <>
              <Text variant="headlineSmall" style={styles.title}>
                Verify mobile OTP
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, marginBottom: 16 }}>
                Enter the 6-digit code sent to +91 {phone}.
              </Text>

              <Surface style={[styles.card, { borderColor: theme.colors.outlineVariant }]} elevation={1}>
                <TextInput
                  mode="outlined"
                  label="6-digit OTP"
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otp}
                  onChangeText={setOtp}
                  style={styles.input}
                />
                <View style={styles.rowBetween}>
                  <Chip compact onPress={() => setOtp('482910')}>
                    Tap to autofill 482910
                  </Chip>
                  <Text variant="labelSmall" style={{ color: theme.colors.onSurfaceVariant }}>
                    Rate-limited OTP
                  </Text>
                </View>
              </Surface>

              <Button mode="contained" onPress={handleVerify} contentStyle={{ height: 48 }}>
                Verify &amp; Continue
              </Button>
              <Button mode="text" onPress={() => setStep(1)} style={{ marginTop: 8 }}>
                Change mobile number
              </Button>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 32 },
  badge: { alignSelf: 'flex-start', marginBottom: 10 },
  title: { fontWeight: '700', marginBottom: 6 },
  card: { padding: 16, borderRadius: 18, borderWidth: 1, marginBottom: 16 },
  input: { marginBottom: 10 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerNote: { textAlign: 'center', marginTop: 14, opacity: 0.7 },
});
