export const stripHiddenRecords = (records = []) =>
  records.filter((record) => record && record.isHidden !== true);

export const filterConsentedAthleteRecords = (records = []) =>
  stripHiddenRecords(records).filter((record) => record.guardianConsentConfirmed !== false);

export const sanitizePublicMembers = (members = []) =>
  stripHiddenRecords(members).map((member) => {
    const plain = typeof member.toJSON === 'function' ? member.toJSON() : { ...member };
    if (!plain.showContactPublicly) {
      delete plain.contact;
    }
    return plain;
  });

export const sanitizePublicDojos = (dojos = []) =>
  stripHiddenRecords(dojos).map((dojo) => {
    const plain = typeof dojo.toJSON === 'function' ? dojo.toJSON() : { ...dojo };
    plain.coaches = (plain.coaches || []).map((coach) => {
      const safeCoach = { ...coach };
      if (!safeCoach.showContactPhonePublicly) delete safeCoach.contactPhone;
      if (!safeCoach.showContactEmailPublicly) delete safeCoach.contactEmail;
      return safeCoach;
    });
    return plain;
  });

export const calculateMedalStatistics = (achievements = []) => {
  const visible = filterConsentedAthleteRecords(achievements);
  let totalGold = 0;
  let totalSilver = 0;
  let totalBronze = 0;
  let totalParticipation = 0;
  const byDiscipline = { Taolu: 0, Sanda: 0, Other: 0 };
  const yearSet = new Set();

  for (const item of visible) {
    if (item.medalType === 'Gold') totalGold += 1;
    else if (item.medalType === 'Silver') totalSilver += 1;
    else if (item.medalType === 'Bronze') totalBronze += 1;
    else totalParticipation += 1;

    if (item.disciplineType && item.disciplineType in byDiscipline) {
      byDiscipline[item.disciplineType] += 1;
    }
    if (item.competitionDate) {
      const year = new Date(item.competitionDate).getUTCFullYear();
      if (Number.isFinite(year)) yearSet.add(year);
    }
  }

  const competitionYears = [...yearSet].sort((a, b) => b - a);
  return {
    totalGold,
    totalSilver,
    totalBronze,
    totalParticipation,
    totalMedals: totalGold + totalSilver + totalBronze,
    currentCompetitionYear: competitionYears[0] || new Date().getUTCFullYear(),
    competitionYears,
    byDiscipline,
  };
};

export const calculateDojoDirectoryStats = (dojos = []) => {
  const visible = stripHiddenRecords(dojos);
  const certifiedCoachesCount = visible.reduce(
    (sum, dojo) => sum + (Array.isArray(dojo.coaches) ? dojo.coaches.length : 0),
    0,
  );
  return {
    affiliatedDojosCount: visible.length,
    certifiedCoachesCount,
  };
};
