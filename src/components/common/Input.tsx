import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing } from '../../theme/colors';

interface Props extends TextInputProps { label?: string; labelIcon?: React.ReactNode; hint?: string; error?: string; password?: boolean; }

export const Input = ({ label, labelIcon, hint, error, password, style, ...props }: Props) => {
  const [show, setShow] = useState(false);
  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelRow}>
          {labelIcon}
          <Text style={[styles.label, labelIcon ? styles.labelWithIcon : null]}>{label}</Text>
        </View>
      )}
      {hint && <Text style={styles.hint}>{hint}</Text>}
      <View style={[styles.wrap, error ? styles.wrapError : styles.wrapNormal]}>
        <TextInput style={[styles.input, style]} placeholderTextColor={Colors.textTertiary} secureTextEntry={password && !show} {...props} />
        {password && <TouchableOpacity onPress={() => setShow(!show)} style={styles.eye}><Ionicons name={show ? 'eye-off' : 'eye'} size={20} color={Colors.textTertiary} /></TouchableOpacity>}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: Spacing.md },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary },
  labelWithIcon: { marginLeft: 6 },
  hint: { fontSize: 12, color: Colors.textTertiary, marginTop: -2, marginBottom: 6 },
  wrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: BorderRadius.md, backgroundColor: Colors.surface },
  wrapNormal: { borderColor: Colors.border },
  wrapError: { borderColor: Colors.error },
  input: { flex: 1, paddingHorizontal: Spacing.lg, paddingVertical: 12, fontSize: 15, color: Colors.textPrimary },
  eye: { paddingHorizontal: 12 },
  error: { fontSize: 12, color: Colors.error, marginTop: 4 },
});
