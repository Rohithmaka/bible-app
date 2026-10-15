import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView, Platform, Alert, Modal, Linking, TextInput } from 'react-native';
import { useBibleStore, ThemeMode, BibleTranslation } from '../../store/useBibleStore';
import { Sun, Moon, Coffee, Type, BookOpen, Volume2, ShieldCheck, RefreshCw, Check, ChevronRight, X, Mail, Globe, Search } from 'lucide-react-native';
import { SUPPORTED_LANGUAGES, TRANSLATION_CATALOG, getTranslationInfo } from '../../engine/translationCatalog';
import { triggerLightHaptic, triggerSuccessHaptic } from '../../services/mobileHaptics';

export default function SettingsScreen() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);
  const [langSearchQuery, setLangSearchQuery] = useState('');

  const {
    themeMode,
    setThemeMode,
    fontSize,
    setFontSize,
    translation,
    setTranslation,
    selectedLanguage,
    setSelectedLanguage,
    playbackSpeed,
    setPlaybackSpeed,
  } = useBibleStore();

  const isDark = themeMode === 'dark';
  const bgColor = isDark ? '#0F172A' : '#F8FAFC';
  const textColor = isDark ? '#F8FAFC' : '#0F172A';
  const cardBg = isDark ? '#1E293B' : '#FFFFFF';
  const borderColor = isDark ? '#334155' : '#E2E8F0';

  const activeLangCode = (selectedLanguage || 'en').toLowerCase();
  const activeLangInfo = SUPPORTED_LANGUAGES.find((l) => l.code.toLowerCase() === activeLangCode);
  const availableVersions = TRANSLATION_CATALOG.filter(
    (t) => t.languageCode.toLowerCase() === activeLangCode && t.active
  );

  const filteredLanguages = SUPPORTED_LANGUAGES.filter((lang) => {
    if (!langSearchQuery.trim()) return true;
    const q = langSearchQuery.toLowerCase();
    return lang.name.toLowerCase().includes(q) || lang.nativeName.toLowerCase().includes(q);
  });

  const handleSelectLanguage = (code: string) => {
    triggerLightHaptic();
    setSelectedLanguage(code);
    setIsLangModalOpen(false);
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset Local Data',
      'Are you sure you want to reset reader preferences to defaults?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            setThemeMode('light');
            setFontSize('md');
            setSelectedLanguage('en');
            setTranslation('KJV');
            setPlaybackSpeed(1.0);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.headerArea}>
        <Text style={[styles.pageTitle, { color: textColor }]}>App Settings</Text>
        <Text style={styles.pageSub}>Customize your Bible reading experience</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Reader Theme Presets */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={styles.sectionHeader}>
            <Sun size={20} color="#4F46E5" style={{ marginRight: 8 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Reader Theme</Text>
          </View>

          <View style={styles.themeOptionsRow}>
            <TouchableOpacity
              onPress={() => setThemeMode('light')}
              style={[
                styles.themeCard,
                { backgroundColor: '#FFFFFF', borderColor: '#E2E8F0' },
                themeMode === 'light' && styles.themeCardActive,
              ]}
            >
              <Sun size={22} color="#F59E0B" />
              <Text style={styles.themeTextLight}>Holy Light</Text>
              {themeMode === 'light' && <Check size={16} color="#4F46E5" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setThemeMode('dark')}
              style={[
                styles.themeCard,
                { backgroundColor: '#0F172A', borderColor: '#334155' },
                themeMode === 'dark' && styles.themeCardActive,
              ]}
            >
              <Moon size={22} color="#94A3B8" />
              <Text style={styles.themeTextDark}>Sanctuary Dark</Text>
              {themeMode === 'dark' && <Check size={16} color="#818CF8" />}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setThemeMode('sepia')}
              style={[
                styles.themeCard,
                { backgroundColor: '#FDFBF7', borderColor: '#E6CCB2' },
                themeMode === 'sepia' && styles.themeCardActive,
              ]}
            >
              <Coffee size={22} color="#9C6644" />
              <Text style={styles.themeTextSepia}>Warm Sepia</Text>
              {themeMode === 'sepia' && <Check size={16} color="#9C6644" />}
            </TouchableOpacity>
          </View>
        </View>

        {/* Font Size Selector */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={styles.sectionHeader}>
            <Type size={20} color="#4F46E5" style={{ marginRight: 8 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Text Size</Text>
          </View>

          <View style={styles.fontSizeGrid}>
            {(['sm', 'md', 'lg', 'xl'] as const).map((size) => {
              const labels = { sm: 'Small (15px)', md: 'Medium (17px)', lg: 'Large (20px)', xl: 'Extra Large (24px)' };
              const isActive = fontSize === size;
              return (
                <TouchableOpacity
                  key={size}
                  onPress={() => setFontSize(size)}
                  style={[
                    styles.fontSizeBtn,
                    { backgroundColor: isDark ? '#0F172A' : '#F1F5F9' },
                    isActive && styles.fontSizeBtnActive,
                  ]}
                >
                  <Text style={[styles.fontSizeLabel, { color: textColor }, isActive && { color: '#FFFFFF' }]}>
                    {labels[size]}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Language & Bible Translation */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={styles.sectionHeader}>
            <Globe size={20} color="#D97706" style={{ marginRight: 8 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Language & Translation</Text>
          </View>

          {/* Current Selection Summary */}
          <View style={[styles.langSummaryBox, { backgroundColor: isDark ? '#0F172A' : '#F1F5F9', borderColor }]}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.langSummaryTitle, { color: textColor }]}>
                {activeLangInfo ? `${activeLangInfo.name} (${activeLangInfo.nativeName})` : 'English'}
              </Text>
              <Text style={styles.langSummarySub}>
                Devotions & Scripture will display in this language
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                triggerLightHaptic();
                setIsLangModalOpen(true);
              }}
              style={styles.changeLangPill}
            >
              <Text style={styles.changeLangPillText}>Change</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Popular Language Chips */}
          <View style={{ marginTop: 12 }}>
            <Text style={styles.chipsHeading}>POPULAR LANGUAGES</Text>
            <View style={styles.quickChipsGrid}>
              {[
                { code: 'en', label: 'English' },
                { code: 'te', label: 'తెలుగు' },
                { code: 'hi', label: 'हिन्दी' },
                { code: 'ta', label: 'தமிழ்' },
                { code: 'kn', label: 'ಕನ್ನಡ' },
                { code: 'ml', label: 'മലയാളം' },
                { code: 'es', label: 'Español' },
              ].map((item) => {
                const isActive = activeLangCode === item.code;
                return (
                  <TouchableOpacity
                    key={item.code}
                    onPress={() => handleSelectLanguage(item.code)}
                    style={[
                      styles.quickLangChip,
                      {
                        backgroundColor: isActive ? '#D97706' : isDark ? '#0F172A' : '#F1F5F9',
                        borderColor: isActive ? '#D97706' : borderColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.quickLangChipText,
                        { color: isActive ? '#FFFFFF' : textColor },
                      ]}
                    >
                      {item.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* All 42 Languages Button */}
          <TouchableOpacity
            onPress={() => {
              triggerLightHaptic();
              setIsLangModalOpen(true);
            }}
            style={[styles.allLangBtn, { borderColor }]}
          >
            <Text style={[styles.allLangBtnText, { color: textColor }]}>
              Browse All 42 Supported Languages
            </Text>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>

          {/* Available Versions for Current Language */}
          {availableVersions.length > 0 && (
            <View style={{ marginTop: 14 }}>
              <Text style={styles.chipsHeading}>
                BIBLE VERSIONS ({activeLangInfo?.name || 'Active'})
              </Text>
              <View style={styles.transList}>
                {availableVersions.map((t) => {
                  const isActive = translation === t.translationId;
                  return (
                    <TouchableOpacity
                      key={t.translationId}
                      onPress={() => {
                        triggerLightHaptic();
                        setTranslation(t.translationId);
                      }}
                      style={[
                        styles.transRow,
                        { borderColor },
                        isActive && styles.transRowActive,
                      ]}
                    >
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.transTitle, { color: textColor }]}>
                          {t.fullName} ({t.abbreviation})
                        </Text>
                        <Text style={styles.transSub}>
                          {t.licenseType ? `${t.languageName} • ${t.licenseType}` : t.languageName}
                        </Text>
                      </View>
                      {isActive && <Check size={18} color="#4F46E5" />}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* Privacy & Trust Center */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={styles.sectionHeader}>
            <ShieldCheck size={20} color="#10B981" style={{ marginRight: 8 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Privacy & Trust</Text>
          </View>

          <TouchableOpacity
            onPress={() => setIsPrivacyModalOpen(true)}
            style={[styles.privacyRow, { borderColor }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.transTitle, { color: textColor }]}>Privacy & Community Rules</Text>
              <Text style={styles.transSub}>How your data is protected & community guidelines</Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* Help & Support Section */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <View style={styles.sectionHeader}>
            <Mail size={20} color="#3B82F6" style={{ marginRight: 8 }} />
            <Text style={[styles.sectionTitle, { color: textColor }]}>Help & Support</Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              Linking.openURL('mailto:selabibleapp@gmail.com?subject=Sela%20Holy%20Bible%20Support%20Request');
            }}
            style={[styles.privacyRow, { borderColor }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.transTitle, { color: textColor }]}>Email Support Team</Text>
              <Text style={{ fontSize: 15, fontWeight: '700', color: '#3B82F6', marginTop: 3, marginBottom: 2 }}>
                selabibleapp@gmail.com
              </Text>
              <Text style={styles.transSub}>
                Tap to email us for feedback, prayer circle support, or technical help.
              </Text>
            </View>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* App Info & Data Options */}
        <View style={[styles.sectionCard, { backgroundColor: cardBg, borderColor }]}>
          <TouchableOpacity onPress={handleResetData} style={styles.resetRow}>
            <RefreshCw size={18} color="#EF4444" style={{ marginRight: 10 }} />
            <Text style={styles.resetText}>Reset Preferences to Default</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Privacy Rules Modal */}
      <Modal
        visible={isPrivacyModalOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsPrivacyModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: cardBg, borderColor }]}>
            <View style={[styles.modalHeader, { borderColor }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ShieldCheck size={22} color="#10B981" style={{ marginRight: 8 }} />
                <Text style={[styles.modalTitle, { color: textColor }]}>Privacy & Community Rules</Text>
              </View>
              <TouchableOpacity onPress={() => setIsPrivacyModalOpen(false)} style={styles.closeBtn}>
                <X size={20} color={textColor} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {/* Privacy Item 1 */}
              <View style={[styles.ruleCard, { borderColor, backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={styles.ruleIcon}>🛡️</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.ruleTitle, { color: textColor }]}>Your Devotionals Are Private</Text>
                  <Text style={styles.ruleDesc}>
                    Your personal study notes, private prayer journal, and bookmarks belong only to you. We never share them with other users.
                  </Text>
                </View>
              </View>

              {/* Privacy Item 2 */}
              <View style={[styles.ruleCard, { borderColor, backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={styles.ruleIcon}>🔒</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.ruleTitle, { color: textColor }]}>Private & Secure</Text>
                  <Text style={styles.ruleDesc}>
                    Your spiritual reflections, prayers, and highlights are encrypted and tied strictly to your email account.
                  </Text>
                </View>
              </View>

              {/* Privacy Item 3 */}
              <View style={[styles.ruleCard, { borderColor, backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={styles.ruleIcon}>🚫</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.ruleTitle, { color: textColor }]}>Zero Ads & No Data Selling</Text>
                  <Text style={styles.ruleDesc}>
                    We will never sell your spiritual reflections, reading habits, or identity to advertising brokers or third parties.
                  </Text>
                </View>
              </View>

              {/* Privacy Item 4 */}
              <View style={[styles.ruleCard, { borderColor, backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={styles.ruleIcon}>🤝</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.ruleTitle, { color: textColor }]}>Community Fellowship Rules</Text>
                  <Text style={styles.ruleDesc}>
                    Public prayer burdens must be reverent and respectful. Inappropriate, hateful, or commercial content is strictly prohibited and will be removed immediately.
                  </Text>
                </View>
              </View>

              {/* Privacy Item 5 */}
              <View style={[styles.ruleCard, { borderColor, backgroundColor: isDark ? '#0F172A' : '#F8FAFC' }]}>
                <Text style={styles.ruleIcon}>🗑️</Text>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.ruleTitle, { color: textColor }]}>Data Deletion Rights</Text>
                  <Text style={styles.ruleDesc}>
                    You can clear all local storage anytime using "Reset Preferences", or email support to permanently delete any cloud records.
                  </Text>
                </View>
              </View>

              {/* Contact Box */}
              <View style={[styles.contactBox, { backgroundColor: isDark ? 'rgba(79, 70, 229, 0.12)' : 'rgba(79, 70, 229, 0.06)' }]}>
                <Text style={[styles.contactTitle, { color: '#4F46E5' }]}>Official Privacy & Support Contact</Text>
                <Text style={[styles.contactEmail, { color: textColor }]}>selabibleapp@gmail.com</Text>
                <Text style={styles.contactSub}>Questions or data requests will be answered within 48 hours.</Text>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* All Languages Picker Modal */}
      <Modal
        visible={isLangModalOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsLangModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { backgroundColor: cardBg, borderColor, maxHeight: '85%' }]}>
            <View style={[styles.modalHeader, { borderColor }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Globe size={22} color="#D97706" style={{ marginRight: 8 }} />
                <Text style={[styles.modalTitle, { color: textColor }]}>Choose App & Devotion Language</Text>
              </View>
              <TouchableOpacity onPress={() => setIsLangModalOpen(false)} style={styles.closeBtn}>
                <X size={20} color={textColor} />
              </TouchableOpacity>
            </View>

            {/* Search Box */}
            <View style={[styles.langSearchBox, { backgroundColor: isDark ? '#0F172A' : '#F1F5F9', borderColor }]}>
              <Search size={16} color="#94A3B8" style={{ marginRight: 8 }} />
              <TextInput
                style={[styles.langSearchInput, { color: textColor }]}
                placeholder="Search languages..."
                placeholderTextColor="#94A3B8"
                value={langSearchQuery}
                onChangeText={setLangSearchQuery}
              />
              {langSearchQuery ? (
                <TouchableOpacity onPress={() => setLangSearchQuery('')}>
                  <X size={16} color="#94A3B8" />
                </TouchableOpacity>
              ) : null}
            </View>

            <ScrollView contentContainerStyle={styles.modalScroll} showsVerticalScrollIndicator={false}>
              {filteredLanguages.map((lang) => {
                const isSelected = activeLangCode === lang.code.toLowerCase();
                return (
                  <TouchableOpacity
                    key={lang.code}
                    onPress={() => handleSelectLanguage(lang.code)}
                    style={[
                      styles.langModalRow,
                      {
                        borderColor,
                        backgroundColor: isSelected ? (isDark ? 'rgba(217, 119, 6, 0.15)' : 'rgba(217, 119, 6, 0.08)') : 'transparent',
                      },
                    ]}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.langModalTitle, { color: textColor, fontWeight: isSelected ? '800' : '600' }]}>
                        {lang.name}
                      </Text>
                      <Text style={styles.langModalNative}>
                        {lang.nativeName} {lang.isIndianLanguage ? '🇮🇳' : ''}
                      </Text>
                    </View>
                    {isSelected && <Check size={18} color="#D97706" />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 36 : 0,
  },
  headerArea: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
  },
  pageSub: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
    marginBottom: 16,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  sectionCard: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  themeOptionsRow: {
    gap: 10,
  },
  themeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  themeCardActive: {
    borderWidth: 2,
    borderColor: '#4F46E5',
  },
  themeTextLight: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
    marginLeft: 12,
  },
  themeTextDark: {
    fontSize: 14,
    fontWeight: '700',
    color: '#F8FAFC',
    flex: 1,
    marginLeft: 12,
  },
  themeTextSepia: {
    fontSize: 14,
    fontWeight: '700',
    color: '#432818',
    flex: 1,
    marginLeft: 12,
  },
  fontSizeGrid: {
    gap: 8,
  },
  fontSizeBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  fontSizeBtnActive: {
    backgroundColor: '#4F46E5',
  },
  fontSizeLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  transList: {
    gap: 10,
  },
  transRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  transRowActive: {
    borderColor: '#4F46E5',
    backgroundColor: '#EEF2FF',
  },
  transTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  transSub: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  resetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  resetText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    maxHeight: '85%',
    paddingBottom: 30,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  closeBtn: {
    padding: 6,
  },
  modalScroll: {
    padding: 20,
    gap: 12,
  },
  ruleCard: {
    flexDirection: 'row',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'flex-start',
    gap: 12,
  },
  ruleIcon: {
    fontSize: 22,
    marginTop: 2,
  },
  ruleTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  ruleDesc: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 19,
  },
  contactBox: {
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
    gap: 4,
  },
  contactTitle: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  contactEmail: {
    fontSize: 16,
    fontWeight: '800',
  },
  contactSub: {
    fontSize: 11,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 2,
  },
  langSummaryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 6,
  },
  langSummaryTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  langSummarySub: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  changeLangPill: {
    backgroundColor: '#D97706',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  changeLangPillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  chipsHeading: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  quickChipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  quickLangChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  quickLangChipText: {
    fontSize: 13,
    fontWeight: '700',
  },
  allLangBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  allLangBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  langSearchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  langSearchInput: {
    flex: 1,
    fontSize: 14,
    padding: 0,
  },
  langModalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderBottomWidth: 1,
  },
  langModalTitle: {
    fontSize: 15,
  },
  langModalNative: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
});
